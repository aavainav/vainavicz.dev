import { IModal as IModalComponent, IModalAction, IModalCloseAction, ModalSize, IModalResult } from "../components/modal";
import { createService, Singleton } from "@common/module";
import { IVueAppService } from "@common/vue";
import { EventEmitter, IEvent } from "@common/event-emitter";
import { ComponentPublicInstance, createApp, defineComponent, DefineComponent, h } from "vue";

import CModal from "../components/modal.vue";

// re-export the modal types for other modules to import
export { IModalAction, IModalCloseAction, IModalResult, ModalSize };

export const IModalService = createService<IModalService>("workbench-modal-service");

/** Defines a service showing modal dialogs for the application. */
export interface IModalService {
    readonly onCloseModal: IEvent<IModalOptions>;
    readonly onShowModal: IEvent<IModalOptions>;
    showModal(options: IModalOptions): IModal;
    showSaveChangesModal(options: ISaveChangesOptions): IModal;
}

export interface ISaveChangesOptions {
    readonly onCancel: () => Promise<void>;
    readonly onDiscard: () => Promise<void>;
    readonly onSave: () => Promise<void>;
}

export interface IModal {
    close(): void;
}

/** Defines options for opening a modal. */
export interface IModalOptions {
    /** An optional title for the modal. */
    readonly title?: string;
    /** A vue component constructor for the modal content or a string message. */
    readonly content: DefineComponent<any, any, any, any, any, any, any, any, any, any, any> | string;
    /** The options to pass to the content component as props if the content is a vue component. */
    readonly contentProps?: any;
    /** A set of actions for the modal that will get rendered as buttons in the footer. */
    readonly actions?: IModalAction[];
    /** An optional close action that will enable a close button in the title bar if defined. */
    readonly close?: IModalCloseAction;
    /** True if the modal should be shown full screen. */
    readonly fullScreen?: boolean;
    /** An optional custom size for the modal when not full screen. */
    readonly size?: ModalSize;
    /** True if the modal should remain open if clicking outside of the box; otherwise false to indicate the modal should close automatically. */
    readonly persistent?: boolean;
}

interface IModalInstance {
    readonly element: Element;
    readonly instance: ComponentPublicInstance;
}

@Singleton
export class ModalService implements IModalService {
    private readonly closeModal = new EventEmitter<IModalOptions>();
    private readonly _showModal = new EventEmitter<IModalOptions>();

    constructor(@IVueAppService private readonly appService: IVueAppService) {
    }

    modalCount = 0;

    get onCloseModal(): IEvent<IModalOptions> {
        return this.closeModal.event;
    }

    get onShowModal(): IEvent<IModalOptions> {
        return this._showModal.event;
    }

    showModal(options: IModalOptions): IModal {
        if (this.modalCount > 2) {
            throw new Error("No more than 3 modals can be opened at a time.");
        }

        let content = options.content;

        if (typeof content === "string") {
            const message = content;
            content = defineComponent({ setup: () => () => h("div", message) });
        }

        const close = () => {
            if (modal) {
                (<any>modal.instance).hide();
                modal.element.remove();

                this.modalCount--;
                this.closeModal.emit(options);
            }
        }

        const mount = (): IModalInstance | undefined => {
            let instance: ComponentPublicInstance | undefined;
            let element: Element | undefined;

            if (typeof document !== undefined) {
                const parent = document.querySelector("[workbench-root]");
    
                if (parent) {
                    element = document.createElement("div");
                    parent.appendChild(element);

                    const app = createApp(defineComponent({
                        methods: {
                            hide: function () {
                                (<IModalComponent>this.$refs.modal).hideModal();
                            }
                        },
                        setup: () => () => h(CModal, {
                            ref: "modal",
                            title: options.title,
                            size: options.size,
                            fullScreen: options.fullScreen,
                            persistent: options.persistent,
                            show: true,
                            close: options.close,
                            actions: options.actions,
                            modalIndex: this.modalCount,
                            onClose: () => close()
                        }, {
                            default: () => h(content, options.contentProps || {})
                        })
                    }));

                    // copy over the app context into the new Vue instance, this is necessary so the content components have access to all the same injectibles/services
                    // note: for some reason setting the context directly doesn't work: app._context = this.appService.app._context;
                    app._context.app = this.appService.app;
                    app._context.components = this.appService.app._context.components;
                    app._context.config = this.appService.app._context.config;
                    app._context.directives = this.appService.app._context.directives;
                    app._context.mixins = this.appService.app._context.mixins;
                    app._context.provides = this.appService.app._context.provides;

                    instance = app.mount(element);

                    this.modalCount++;
                    this._showModal.emit(options);
                }
            }

            return element && instance && ({ element, instance });
        };

        const modal = mount();

        return { close };
    }

    showSaveChangesModal(options: ISaveChangesOptions): IModal {
        return this.showModal({
            title: "Are you sure you want to leave?",
            content: defineComponent({
                setup: () => () => h("div", "You have unsaved changes. You can either save your changes, discard your changes, or cancel to continue editing.")
            }),
            contentProps: {},
            actions: [
                {
                    title: "Cancel",
                    invoke: () => options.onCancel().then(() => ({ result: true }))
                },
                {
                    title: "Discard changes",
                    invoke: () => options.onDiscard().then(() => ({ result: true }))
                },
                {
                    title: "Save changes",
                    primary: true,
                    invoke: () => options.onSave().then(() => ({ result: true }))
                },
            ],
            persistent: true
        });
    }
}