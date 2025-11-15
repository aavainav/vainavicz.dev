import { ComponentPublicInstance, createApp, defineComponent, DefineComponent, h } from "vue";
import { IModal, IModalAction, IModalCloseAction, ModalSize } from "../components/modal";

import FModal from "../components/modal.vue";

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
    readonly instance: ComponentPublicInstance;
    readonly element: Element;
    readonly app?: ReturnType<typeof createApp>;
}

export interface IModalManager {
}

/**
 * The `ModalManager` class provides a utility for displaying modals dynamically in a Vue.js application.
 * It allows you to define modal content, properties, and actions, and handles the lifecycle of the modal,
 * including mounting and unmounting the Vue component.
 */
export class ModalManager implements IModalManager {
    /**
     * Displays a modal dialog with the specified options.
     *
     * This method creates and mounts a Vue component dynamically to display
     * a modal dialog. The modal can be customized with various options such
     * as title, size, content, and actions. The modal is automatically unmounted
     * and removed from the DOM when closed.
     *
     * @param options - The configuration options for the modal.
     * @param options.title - The title of the modal.
     * @param options.size - The size of the modal (e.g., "small", "medium", "large").
     * @param options.fullScreen - Whether the modal should be displayed in full-screen mode.
     * @param options.persistent - Whether the modal should be persistent (not closable by clicking outside).
     * @param options.show - Whether the modal should be initially visible.
     * @param options.close - A callback function to be invoked when the modal is closed.
     * @param options.actions - The actions (e.g., buttons) to display in the modal footer.
     * @param options.content - The content to display inside the modal. Can be a string or a Vue component.
     * @param options.contentProps - Props to pass to the content component, if applicable.
     *
     * @returns A promise that resolves when the modal is shown.
     */
    public static async showModal(options: IModalOptions): Promise<void> {
        let content = options.content;

        if (typeof content === "string") {
            const message = content;
            content = defineComponent({ setup: () => () => h("div", message) });
        }

        // Create a container element for the modal
        const container = document.createElement("div");
        document.body.appendChild(container);

        // Define the close function
        const close = () => {
            if (modal) {
                (<any>modal.instance).hide();
                modal.element.remove();

                if (modal.app) {
                    modal.app.unmount();
                }

                container.remove(); // Remove the container element
            }
        };

        // Define the modal component
        const mount = (): IModalInstance | undefined => {
            let instance: ComponentPublicInstance | undefined;
            let element: Element | undefined;
            let app: ReturnType<typeof createApp> | undefined;

            if (typeof document !== undefined) {
                const parent = document.querySelector("#app");
    
                if (parent) {
                    element = document.createElement("div");
                    parent.appendChild(element);

                    const app = createApp(defineComponent({
                        components: { FModal },
                        methods: {
                            hide: function () {
                                (<IModal>this.$refs.modal).hideModal();
                            }
                        },
                        setup: () => () => h(FModal, {
                            ref: "modal",
                            title: options.title,
                            size: options.size,
                            fullScreen: options.fullScreen,
                            persistent: options.persistent,
                            show: true,
                            close: options.close,
                            actions: options.actions,
                            onClose: () => close()
                        }, {
                            default: () => h(content, options.contentProps || {})
                        })
                    }));

                    instance = app.mount(element);
                }
            }

            return element && instance && ({ element, instance, app });
        };

        const modal = mount();

        return Promise.resolve();
    }
}