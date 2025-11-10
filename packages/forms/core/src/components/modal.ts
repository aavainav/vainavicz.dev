import "bootstrap/js/dist/modal";
import { defineComponent, onMounted, PropType, ref } from "vue";
import { modalEventsEmitter } from "../events/modal-events";
import { IModalOptions, ModalManager } from "../services/modal-manager";

export type ModalSize = "sm" | "lg" | "xl";

/** Defines public functions for the modal component. */
export interface IModal {
    hideModal(): void;
    showModal(): void;
}

/** Defines an action that will be appended to the modal footer. */
export interface IModalAction {
    readonly title: string;
    readonly primary?: boolean;
    readonly invoke: () => Promise<IModalResult>;
}

/** Defines a special action that will add a close 'x' button to the title bar for the modal. */
export interface IModalCloseAction {
    readonly invoke: () => Promise<IModalResult>;
}

/** Represents the result of a modal action. */
export interface IModalResult {
    /** True if an action was successful and the modal should close; otherwise false to indicate the action failed and the modal will remain open. */
    readonly result: boolean;
}

export default defineComponent({
    name: "FModal",
    emits: ["close"],
    props: {
        title: { type: String },
        size: { type: String as PropType<ModalSize> },
        persistent: { type: Boolean },
        fullScreen: { type: Boolean },
        show: { type: Boolean, default: true },
        backdrop: { type: Boolean, default: true },
        modalIndex: { type: Number, default: 0 },
        close: { type: Object as PropType<IModalCloseAction> },
        actions: { type: Array as PropType<Array<IModalAction>> }
    },
    setup: (props, context) => {
        let backdropElement: HTMLElement | undefined;
        let currentAction: IModalAction | IModalCloseAction | undefined;

        const root = ref<HTMLElement>();
        const pendingAction = ref(false);
        const isShown = ref(false);

        modalEventsEmitter.on("modal-show", async (options: IModalOptions) => {
            await ModalManager.showModal(options);
        });

        onMounted(() => {
            if (props.show) {
                showModal();
            }
        });

        function invokeAction(action: IModalAction | IModalCloseAction): void {
            currentAction = action;
            pendingAction.value = true;
    
            // TODO: handle error when invoking action
            action.invoke().then(result => {
                if (result.result) {
                    context.emit("close");
                }
    
                currentAction = undefined;
                pendingAction.value = false;
            });
        }

        function hideModal(): void {
            if (isShown.value && root.value) {
                isShown.value = false;
    
                document.body.classList.remove("modal-open");
    
                root.value.removeAttribute("aria-modal");
                root.value.removeAttribute("role");
                root.value.setAttribute("aria-hidden", "true");
                root.value.classList.remove("show");
    
                if (backdropElement) {
                    backdropElement.remove();
                    backdropElement = undefined;
                }
            }
        }

        function showModal(): void {
            if (!isShown.value && root.value) {
                isShown.value = true;
                document.body.classList.add("modal-open");
    
                root.value.removeAttribute("aria-hidden");
                root.value.setAttribute("aria-modal", "true");
                root.value.setAttribute("role", "dialog");
                root.value.classList.add("show");
    
                if (props.backdrop) {
                    backdropElement = document.createElement("div");
                    backdropElement.classList.add("modal-backdrop", "fade", "show");
    
                    if (props.modalIndex > 0) {
                        // 1060 is the z-index used by Bootstrap 5 for modals: https://getbootstrap.com/docs/5.0/layout/z-index/
                        backdropElement.style.zIndex = (1060 + props.modalIndex).toString();
                    }
    
                    document.body.append(backdropElement);
                }
            }
        }

        return {
            getActionClass: (action: IModalAction) => ({
                "btn": true,
                "btn-outline-secondary": !action.primary,
                "btn-primary": action.primary
            }),
            getCustomModalClass: () => ({
                fullscreen: props.fullScreen,
                "modal-sm": props.size === "sm",
                "modal-lg": props.size === "lg",
                "modal-xl": props.size === "xl"
            }),
            getCustomModalStyle: () => ({ 
                "display": isShown.value ? "block" : "none",
                "z-index": 1060 + props.modalIndex + 1 
            }),
            isAsyncAction: (action: IModalAction) => action === currentAction,
            isCloseVisible: () => props.close !== undefined,
            invokeAction,
            invokeClose: () => invokeAction(props.close!),
            hideModal,
            showModal,
            pendingAction,
            root
        };
    }
});