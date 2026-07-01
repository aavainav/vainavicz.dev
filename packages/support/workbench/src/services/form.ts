import cloneDeep from "lodash.clonedeep";
import includes from "lodash.includes";
import isEqualWith from "lodash.isequalwith";
import omitBy from "lodash.omitby";
import { isReactive, onBeforeUnmount, reactive, watch, WatchStopHandle } from "vue";
import { IModalService } from "@common/modal";
import { createService, Transient } from "@shrub/core";
import { INavigationService } from "./navigation";

export const IFormService = createService<IFormService>("workbench-form-service");

/** Provides functionality for monitoring changes, editing, and saving data on a form. */
export interface IEditableForm<TData extends object, TResult> {
    /** The data being edited on the form. */
    readonly data: TData;
    /** True if there are pending changes that have not been saved. */
    readonly hasPendingChanges: boolean;
    /** True if the form is currently saving. */
    readonly isSaving: boolean;
    /** Attempts to close the form and presents the user with a dialog if there are pending changes unless the caller explicitly wants to discard any changes. */
    close(navigateTo?: string, discardChanges?: boolean): Promise<boolean>;
    /** Disposes the form and detaches routing hooks and data watchers. */
    dispose(): void;
    /** Saves current changes to the form data and optionally navigates to the specified route if successful. */
    saveChanges(navigateTo?: string | ((result: TResult) => string)): Promise<boolean>;
    /** Manually enables change tracking when disableChangeTracking was true while creating the editable form. */
    trackChanges(): void;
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
        @IModalService private readonly modalService: IModalService,
        @INavigationService private readonly navigationService: INavigationService) {
    }

    createEditableForm<TData extends object, TResult>(options: IEditableFormOptions<TData, TResult>): IEditableForm<TData, TResult> {
        if (!isReactive(options.data)) {
            throw new Error("data is expected to be reactive.");
        }
        
        let snapshot: TData;
        let closing: Promise<boolean> | undefined;

        // make the state reactive so that Vue components can use the properties and be reactive
        const state: IEditableFormState = reactive({
            hasPendingChanges: false,
            isDisposed: false,
            isSaving: false
        });

        const checkForPendingChanges = () => state.hasPendingChanges = snapshot !== undefined && !isEqualWith(options.data, snapshot, compare);
        const close = (navigateTo?: string, discardChanges?: boolean) => closing = closing || new Promise(async resolve => {
            let result = true;
            
            if (discardChanges) {
                // simply reset hasPendingChanges to false if discarding
                state.hasPendingChanges = false;    
            }

            if (navigateTo) {
                // the navigation guard will handle if there are pending changes or not
                // if the route navigation fails (e.g. canceled) then an error will be returned
                result = await router.push(navigateTo).then(err => !err);
            }
            else if (state.hasPendingChanges) {
                result = await new Promise(resolve => this.modalService.showSaveChangesModal({
                    onCancel: async () => resolve(false),
                    onDiscard: async () => resolve(true),
                    // TODO: catch error?
                    onSave: () => saveChanges().then(result => resolve(result))
                }));
            }

            if (result) {
                dispose();
            }
            else {
                // set closing back to undefined if the operation is being aborted
                closing = undefined;
            }

            resolve(result);
        });
        const dispose = () => {
            if (!state.isDisposed) {
                routeChangingHook.remove();

                if (removeWatch) {
                    removeWatch();
                }

                state.isDisposed = true;
            }
        };
        const saveChanges = async (navigateTo?: string | ((result: TResult | boolean) => string)) => {
            if (options.validate && !options.validate(options.data)) {
                return false;
            }

            state.isSaving = true;

            // TODO: handle catch
            const result = await options.save(options.data);
            state.isSaving = false;
            
            if (result !== false) {
                state.hasPendingChanges = false;
                snapshot = cloneDeep(options.data);

                if (navigateTo) {
                    navigateTo = typeof navigateTo === "function" ? navigateTo(result) : navigateTo;
                    await router.push(navigateTo);
                }
            }
    
            return result !== false;
        };
        
        const trackChanges = () => {
            if (!removeWatch) {
                snapshot = cloneDeep(options.data);
                removeWatch = watch(() => options.data, checkForPendingChanges, { deep: true });
            }
        };

        let removeWatch: WatchStopHandle | undefined;

        const router = this.navigationService.router;
        const routeChangingHook = this.navigationService.onRouteChanging.on(args => new Promise<void>(resolve => {
            if (state.hasPendingChanges) {
                this.modalService.showSaveChangesModal({
                    onCancel: async () => {
                        // prevent navigating away if the user cancels the save request
                        args.prevent = true;
                        resolve();
                    },
                    onDiscard: async () => {
                        // simply resolve and navigate away
                        resolve();
                    },
                    // save the changes and then navigate away
                    // TODO: catch error?
                    onSave: () => saveChanges().then(result => {
                        args.prevent = !result;
                        resolve();
                    })
                });
            }
            else {
                resolve();
            }
        }));

        if (!options.disableChangeTracking) {
            trackChanges();
        }

        if (!options.disableAutoDispose) {
            onBeforeUnmount(() => dispose());
        }

        return {
            data: options.data,
            get hasPendingChanges() {
                return state.hasPendingChanges;
            },
            get isSaving() {
                return state.isSaving;
            },
            close,
            dispose,
            saveChanges,
            trackChanges
        };
    }
}