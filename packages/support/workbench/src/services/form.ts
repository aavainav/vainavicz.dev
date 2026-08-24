import cloneDeep from "lodash.clonedeep";
import includes from "lodash.includes";
import isEqualWith from "lodash.isequalwith";
import omitBy from "lodash.omitby";
import { IEvent, EventEmitter } from "@common/event-emitter";
import { IModel, IValidationResult } from "@common/model";
import { createService, Singleton } from "@shrub/core";

import { IModalService } from "./modal";

export const IFormService = createService<IFormService>("workbench-form-service");

export const toValidateResult = <TData extends IModel>(result: IValidationResult<TData>): IValidateResult<TData> =>
    ({ isValid: result.isValid, data: result.model });

/** A callback invoked when an editable form's data or state changes. */
export type EditableFormListener = () => void;

/** Unsubscribes a previously registered EditableFormListener. */
export type EditableFormUnsubscribe = () => void;

/** The result of validating a form's data. */
export interface IValidateResult<TData> {
    readonly isValid: boolean;
    readonly data: TData;
}

/** A combined snapshot of an editable form's data and state. */
export interface IEditableFormSnapshot<TData> {
    readonly data: TData;
    readonly hasPendingChanges: boolean;
    readonly isSaving: boolean;
}

/** Common data/change-tracking surface shared by all editable forms. */
export interface IEditableForm<TData extends object> {
    /** The data being edited on the form. */
    readonly data: TData;
    /** True if there are pending changes relative to the last tracked/committed snapshot. */
    readonly hasPendingChanges: boolean;
    /** True if the form is currently committing (saving/submitting). */
    readonly isSaving: boolean;
    /** The onEditableFormChanged event. */
    readonly onEditableFormChanged: IEvent<void>;
    /** Disposes the form and detaches routing hooks and data watchers. */
    dispose(): void;
    /** Returns a combined data+state snapshot. */
    getSnapshot(): IEditableFormSnapshot<TData>;
    /** Subscribes to data/state changes. */
    subscribe(callback: EditableFormListener): EditableFormUnsubscribe;
    /** Manually enables change tracking when disableChangeTracking was true while creating the editable form. */
    trackChanges(): void;
    /** Merges a partial update (or applies an updater function) into the form data and notifies listeners. */
    update(partial: Partial<TData> | ((data: TData) => TData)): void;
}

/** An editable form that guards navigation when there are unsaved changes and persists data via a save callback. */
export interface IEditableSaveForm<TData extends object, TResult> extends IEditableForm<TData> {
    /** Attempts to close the form and presents the user with a dialog if there are pending changes unless the caller explicitly wants to discard any changes. */
    close(navigateTo?: string, discardChanges?: boolean): Promise<boolean>;
    /** Saves current changes to the form data and optionally navigates to the specified route if successful. */
    saveChanges(navigateTo?: string | ((result: TResult) => string)): Promise<boolean>;
}

/** An editable form for submitting data with no unsaved-changes navigation guard. */
export interface IEditableSubmitForm<TData extends object> extends IEditableForm<TData> {
    /** Submits current changes to the form data and optionally navigates to the specified route if successful. */
    submitChanges(navigateTo?: string): Promise<void>;
}

/** Defines base options shared by all editable forms. */
export interface IEditableFormOptions<TData extends object> {
    /** The data to edit. */
    readonly data: TData;
    /** If true the form will need to be disposed manually; otherwise, onBeforeMount will be hooked and the form disposed automatically. */
    readonly disableAutoDispose?: boolean;
    /**
     * True to disable change tracking when creating the editable form. This is useful when the UI sets/modifies the data when mounting and those changes should be ignored.
     * Change tracking can then be enabled by invoking 'trackChanges' on the editable form.
     */
    readonly disableChangeTracking?: boolean;
    /** An optional callback that will be called to validate the form before committing. */
    readonly validate?: (data: TData) => IValidateResult<TData>;
}

/** Defines options for creating an editable save form. */
export interface IEditableSaveFormOptions<TData extends object, TResult> extends IEditableFormOptions<TData> {
    /** A callback responsible for saving the data; return false to signal a failed save and prevent navigating away from the current page. */
    readonly save: (data: TData) => Promise<TResult | false> | TResult | false;
}

/** Defines options for creating an editable submit form. */
export interface IEditableSubmitFormOptions<TData extends object> extends IEditableFormOptions<TData> {
    /** A callback responsible for submitting the data; return false to signal a failed submit. */
    readonly submit: (data: TData) => Promise<boolean> | boolean;
}

/** Defines a service that provides utilities for forms shown in the workbench. */
export interface IFormService {
    /** Creates an editable form for the specified data and save callback, with unsaved-changes navigation guarding. */
    createEditableForm<TData extends object, TResult>(options: IEditableSaveFormOptions<TData, TResult>): IEditableSaveForm<TData, TResult>;
    /** Creates an editable form for the specified data and submit callback, with no navigation guarding. */
    createSubmitForm<TData extends object>(options: IEditableSubmitFormOptions<TData>): IEditableSubmitForm<TData>;
}

interface IEditableFormState {
    hasPendingChanges: boolean;
    isDisposed: boolean;
    isSaving: boolean;
}

function compare(lhs: any, rhs: any): boolean | undefined {
    if (!Array.isArray(lhs) && !Array.isArray(rhs)) {
        // the isEqual function will return false for the following: isEqualWith({ a: undefined }, { });
        if (typeof lhs === "object" && typeof rhs === "object") {
            if (includes(lhs, undefined) || includes(rhs, undefined)) {
                return isEqualWith(
                    omitBy(lhs, value => value === undefined),
                    omitBy(rhs, value => value === undefined),
                    compare);
            }
        }

        // allow for boolean falsy (i.e. boolean false and undefined should be equal)
        // this is to handle instances when a false value is omitted from an object
        if (typeof lhs === "boolean" && typeof rhs === "undefined") {
            return lhs === false;
        }

        if (typeof lhs === "undefined" && typeof rhs === "boolean") {
            return rhs === false;
        }
    }

    return undefined;
}

/** Internal shape shared by both editable-save and editable-submit forms. */
interface IEditableFormBase<TData extends object> {
    readonly publicApi: IEditableForm<TData>;
    /** The state of the editable form. */
    readonly state: IEditableFormState;
    /** Gets the current combined data+state snapshot. */
    readonly getSnapshot: () => IEditableFormSnapshot<TData>;
    /** Runs a commit function (save/submit) around the standard isSaving/emit/re-snapshot lifecycle. */
    runCommit<TCommitResult>(commit: (data: TData) => Promise<TCommitResult> | TCommitResult, isSuccess: (result: TCommitResult) => boolean): Promise<TCommitResult>;
    /** Runs `validate` against the current data, adopting whatever data instance it returns. */
    runValidate(validate?: (data: TData) => IValidateResult<TData>): boolean;
}

@Singleton
export class FormService implements IFormService {
    constructor(
        @IModalService private readonly modalService: IModalService) {
    }

    createEditableForm<TData extends object, TResult>(options: IEditableSaveFormOptions<TData, TResult>): IEditableSaveForm<TData, TResult> {
        const base = this.createBase(options);
        let closing: Promise<boolean> | undefined;

        const commit = async (): Promise<boolean> => {
            if (!base.runValidate(options.validate)) {
                return false;
            }

            const result = await base.runCommit(options.save, result => result !== false);
            return result !== false;
        };

        const close = (navigateTo?: string, discardChanges?: boolean) => closing = closing || new Promise<boolean>(async resolve => {
            let result = true;

            if (discardChanges) {
                base.state.hasPendingChanges = false;
            }
            else if (base.state.hasPendingChanges) {
                result = await new Promise<boolean>(resolveModal => this.modalService.showSaveChangesModal({
                    onCancel: async () => resolveModal(false),
                    onDiscard: async () => resolveModal(true),
                    onSave: () => commit().then(resolveModal)
                }));
            }

            if (result) {
                base.publicApi.dispose();
            }
            else {
                closing = undefined;
            }

            resolve(result);
        });

        const saveChanges = async (navigateTo?: string | ((result: TResult) => string)): Promise<boolean> => {
            const success = await commit();

            if (success && navigateTo) {
                // const path = typeof navigateTo === "function" ? navigateTo(lastResult) : navigateTo;
                // this.router.navigate(path);
            }

            return success;
        };

        return Object.assign(base.publicApi, { close, saveChanges }) as IEditableSaveForm<TData, TResult>;
    }

    createSubmitForm<TData extends object>(options: IEditableSubmitFormOptions<TData>): IEditableSubmitForm<TData> {
        const base = this.createBase(options);

        const submitChanges = async (navigateTo?: string): Promise<void> => {
            if (!base.runValidate(options.validate)) {
                return;
            }

            await base.runCommit(options.submit, result => result === true);

            if (navigateTo) {
                // perform navigation here
            }
        };

        return Object.assign(base.publicApi, { submitChanges }) as IEditableSubmitForm<TData>;
    }

    private createBase<TData extends object>(options: IEditableFormOptions<TData>): IEditableFormBase<TData> {
        let data = cloneDeep(options.data);
        let snapshot: TData | undefined;
        let snapshotCache: IEditableFormSnapshot<TData>;

        const editableFormChanged = new EventEmitter<void>();

        const state: IEditableFormState = {
            hasPendingChanges: false,
            isDisposed: false,
            isSaving: false
        };

        // Still needed for update(): merging an externally-supplied partial isn't something
        // an immutable model can do generically on its own, since TData isn't guaranteed to be
        // an IModel — this stays a form-service-level concern.
        const withPrototype = (source: TData, overrides?: Partial<TData>): TData =>
            Object.assign(Object.create(Object.getPrototypeOf(source)), source, overrides ?? {});

        const checkForPendingChanges = () => {
            state.hasPendingChanges = snapshot !== undefined && !isEqualWith(data, snapshot, compare);
        };

        const refreshSnapshot = () => {
            snapshotCache = { data, hasPendingChanges: state.hasPendingChanges, isSaving: state.isSaving };
        };

        // Every change to data or state should go through notify() so the cached snapshot is always rebuilt.
        const notify = () => {
            refreshSnapshot();
            editableFormChanged.emit();
        };

        const update = (partial: Partial<TData> | ((current: TData) => TData)): void => {
            if (state.isDisposed) {
                return;
            }

            data = typeof partial === "function"
                ? (partial as (current: TData) => TData)(data)
                : withPrototype(data, partial);

            checkForPendingChanges();
            notify();
        };

        const trackChanges = (): void => {
            snapshot = cloneDeep(data);
            checkForPendingChanges();
            notify();
        };

        const dispose = () => {
            if (!state.isDisposed) {
                state.isDisposed = true;
            }
        };

        const getSnapshot = (): IEditableFormSnapshot<TData> => snapshotCache;

        const subscribe = (callback: EditableFormListener): EditableFormUnsubscribe => {
            const subscription = editableFormChanged.event(callback);
            return () => subscription.remove();
        };

        const runCommit = async <TCommitResult>(commit: (data: TData) => Promise<TCommitResult> | TCommitResult, isSuccess: (result: TCommitResult) => boolean): Promise<TCommitResult> => {
            state.isSaving = true;
            notify();

            const result = await commit(data);
            state.isSaving = false;

            if (isSuccess(result)) {
                state.hasPendingChanges = false;
                snapshot = cloneDeep(data);
            }

            notify();

            return result;
        };

        const runValidate = (validate?: (data: TData) => IValidateResult<TData>): boolean => {
            if (!validate) {
                return true;
            }

            const result = validate(data);
            data = result.data;
            checkForPendingChanges();
            notify();

            return result.isValid;
        };

        refreshSnapshot();

        if (!options.disableChangeTracking) {
            trackChanges();
        }

        const publicApi: IEditableForm<TData> = {
            get data() { return data; },
            get hasPendingChanges() { return state.hasPendingChanges; },
            get isSaving() { return state.isSaving; },
            get onEditableFormChanged() { return editableFormChanged.event; },
            dispose,
            getSnapshot,
            subscribe,
            trackChanges,
            update
        };

        return { publicApi, state, getSnapshot, runCommit, runValidate };
    }
}