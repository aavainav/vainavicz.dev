import { createApp, defineComponent, DefineComponent, h } from "vue";
import { FModal, IModal, IModalAction, IModalCloseAction, ModalSize } from "@forms/core";
import { IService } from "@forms/services";

export interface IViolationLookupModalOptions {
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

export interface IViolationLookupModalService extends IService {
    showLookupModal(options: IViolationLookupModalOptions): Promise<void>;
}

export class ViolationLookupModalService implements IViolationLookupModalService {
    readonly name: string = "violation-lookup-modal-service";

    public async showLookupModal(options: IViolationLookupModalOptions): Promise<void> {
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
            if (app) {
                app.unmount(); // Unmount the Vue app
                container.remove(); // Remove the container element
            }
        };

        // Define the modal component
        const modal = defineComponent({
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
        });

        // Create and mount the Vue app
        const app = createApp(modal);
        app.mount(container);

        return Promise.resolve();
    }
}