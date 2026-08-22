import cloneDeep from "lodash.clonedeep";
import includes from "lodash.includes";
import isEqualWith from "lodash.isequalwith";
import omitBy from "lodash.omitby";
import { IEvent, EventEmitter } from "@common/event-emitter";
import { createService, Transient } from "@shrub/core";

import { IModalService } from "./modal";

export const IFormService = createService<IFormService>("workbench-form-service");

/** A callback invoked when an editable form's data or state changes. */
export type EditableFormListener = () => void;
/** Unsubscribes a previously registered EditableFormListener. */
export type EditableFormUnsubscribe = () => void;

/** Provides functionality for monitoring changes, editing, and saving data on a form. */
export interface IEditableForm<TData extends object, TResult> {
    /** The data being edited on the form. */
    readonly data: TData;
    /** True if there are pending changes that have not been saved. */
    readonly hasPendingChanges: boolean;
    /** True if the form is currently saving. */
    readonly isSaving: boolean;
    /** The onEditableFormChanged event. */
    readonly onEditableFormChanged: IEvent<void>;
    /** Attempts to close the form and presents the user with a dialog if there are pending changes unless the caller explicitly wants to discard any changes. */
    close(navigateTo?: string, discardChanges?: boolean): Promise<boolean>;
    /** Disposes the form and detaches routing hooks and data watchers. */
    dispose(): void;
    /** Returns the current data snapshot. */
    getSnapshot(): TData;
    /** Saves current changes to the form data and optionally navigates to the specified route if successful. */
    saveChanges(navigateTo?: string | ((result: TResult) => string)): Promise<boolean>;
    /** Subscribes to data/state changes. Returns an unsubscribe function. */
    subscribe(callback: EditableFormListener): EditableFormUnsubscribe;
    /** Manually enables change tracking when disableChangeTracking was true while creating the editable form. */
    trackChanges(): void;
    /** Merges a partial update (or applies an updater function) into the form data and notifies listeners. */
    update(partial: Partial<TData> | ((data: TData) => TData)): void;
}

/** Defines options for creating an editable form. */
export interface IEditableFormOptions<TData extends object, TResult> {
    /** The data to edit. */
    readonly data: TData;
    /** If true the form will need to be disposed manually; otherwise, onBeforeMount will be hooked and the form disposed automatically. */
    readonly disableAutoDispose?: boolean;
    /**
     * True to disable change tracking when creating the editable form. This is useful when the UI sets/modifies the data when mounting and those changes should be ignored.
     * Change tracking can then be enabled by invoking 'trackChanges' on the editable form.
     */
    readonly disableChangeTracking?: boolean;
    /** An optional callback that will be called to validate the form before saving. */
    readonly validate?: (data: TData) => boolean;
    /** A callback responsible for saving the data; return false to signal a failed save and prevent navigating away from the current page. */
    readonly save: (data: TData) => Promise<TResult | false> | TResult | false;
}

/** Defines a service that provides utilities for forms shown in the workbench. */
export interface IFormService {
    /** Creates an editable form for the specified data and save callback. */
    createEditableForm<TData extends object, TResult>(options: IEditableFormOptions<TData, TResult>): IEditableForm<TData, TResult>;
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

@Transient
export class FormService implements IFormService {
    constructor(
        @IModalService private readonly modalService: IModalService) {
    }

    createEditableForm<TData extends object, TResult>(options: IEditableFormOptions<TData, TResult>): IEditableForm<TData, TResult> {
        let data = cloneDeep(options.data);
        let snapshot: TData | undefined;
        let closing: Promise<boolean> | undefined;

        const editableFormChanged = new EventEmitter<void>();

        const state: IEditableFormState = {
            hasPendingChanges: false,
            isDisposed: false,
            isSaving: false
        };

        const checkForPendingChanges = () => {
            state.hasPendingChanges = snapshot !== undefined && !isEqualWith(data, snapshot, compare);
        };

        const close = (navigateTo?: string, discardChanges?: boolean) => closing = closing || new Promise(async resolve => {
            let result = true;

            if (discardChanges) {
                state.hasPendingChanges = false;
            }
            else if (state.hasPendingChanges) {
                result = await new Promise<boolean>(resolveModal => this.modalService.showSaveChangesModal({
                    onCancel: async () => resolveModal(false),
                    onDiscard: async () => resolveModal(true),
                    onSave: () => saveChanges().then(result => resolveModal(result))
                }));
            }

            if (result) {
                dispose();
            }
            else {
                closing = undefined;
            }

            resolve(result);
        });

        const dispose = () => {
            if (!state.isDisposed) {
                state.isDisposed = true;
            }
        };

        const saveChanges = async (navigateTo?: string | ((result: TResult | boolean) => string)): Promise<boolean> => {
            if (options.validate && !options.validate(data)) {
                return false;
            }

            state.isSaving = true;
            editableFormChanged.emit();

            const result = await options.save(data);
            state.isSaving = false;

            if (result !== false) {
                state.hasPendingChanges = false;
                snapshot = cloneDeep(data);
            }

            editableFormChanged.emit();

            return result !== false;
        };

        const trackChanges = (): void => {
            snapshot = cloneDeep(data);
            
            checkForPendingChanges();
            editableFormChanged.emit();
        };

        const getSnapshot = (): TData => data;

        const subscribe = (callback: EditableFormListener): EditableFormUnsubscribe => {
            const subscription = editableFormChanged.event(callback);
            return () => subscription.remove();
        };

        if (!options.disableChangeTracking) {
            trackChanges();
        }

        const update = (partial: Partial<TData> | ((current: TData) => TData)): void => {
            if (state.isDisposed) {
                return;
            }

            data = typeof partial === "function"
                ? (partial as (current: TData) => TData)(data)
                : { ...data, ...partial };

            checkForPendingChanges();
            editableFormChanged.emit();
        };

        return {
            get data() { return data; },
            get hasPendingChanges() { return state.hasPendingChanges; },
            get isSaving() { return state.isSaving; },
            get onEditableFormChanged() { return editableFormChanged.event; },
            close,
            dispose,
            getSnapshot,
            saveChanges,
            subscribe,
            trackChanges,
            update,
        };
    }
}