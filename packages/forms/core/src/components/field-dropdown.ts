import { createPopper, Instance, Options, Placement, State } from "@popperjs/core";
import { defineComponent, h, nextTick, PropType, ref, VNodeArrayChildren } from "vue";
import { ButtonSize, ButtonStyle, ButtonType, ButtonVariant } from "./button";
import FButton from "./button";

export type { Placement, State };

export type DropdownArrowDisplay = "right" | "hidden";
export type DropdownMenuWidth = "auto" | "stretch";
// top/bottom padding is added to the menu by default; 'none' can be used to remove the extra padding
export type DropdownMenuPadding = "default" | "none";
type ComponentEvents = "before-show" | "hide" | "initialized" | "menu" | "menu-first-update" | "show";

export interface IDropdownController {
    hideMenu(): void;
    showMenu(): void;
    toggleMenu(): void;
}

/** Defines an item for the drop down when loading from a set of data-driven items. */
export interface IDropdownItem {
    readonly disabled?: boolean;
    readonly icon?: string;
    /** True to keep the drop down open when the item is clicked; the default is false. */
    readonly keepOpen?: boolean;
    readonly onClick: () => void;
    readonly text: string | (() => string);
    readonly subText?: string | (() => string);
}

export interface IDropdownProps {
    readonly arrowDisplay?: DropdownArrowDisplay;
    readonly disabled?: boolean;
    /** Specifies custom CSS classes to add to the drop down button. */
    readonly buttonClass?: string;
    /** Specifies the type of button to use for the dropdown; the default is a link (anchor tag). */
    readonly buttonType?: ButtonType;
    readonly buttonStyle?: ButtonStyle;
    readonly buttonSize?: ButtonSize;
    readonly buttonVariant?: ButtonVariant;
    readonly menuPlacement?: Placement;
    readonly fallbackPlacements?: Placement[];
    readonly menuWidth?: DropdownMenuWidth;
    /** The menu offset is based on the popper js options: https://popper.js.org/docs/v2/modifiers/offset/ */
    readonly menuOffset?: [number, number];
    readonly icon?: string;
    readonly title?: string;
}

const eventListenerOptions = { passive: true, capture: true };

export const DropdownDivider = defineComponent({
    setup: () => () => h("div", { class: ["dropdown-divider"] })
});

export const DropdownItem = defineComponent({
    name: "FFieldDropdownItem",
    props: {
        controller: { required: true, type: Object as PropType<IDropdownController> },
        item: { required: true, type: Object as PropType<IDropdownItem> }
    },
    setup: (props, context) => {
        let text = typeof props.item.text === "string" ? props.item.text : props.item.text();
        let subText = typeof props.item.subText === "string" 
            ? props.item.subText 
            : props.item.subText && props.item.subText();

        if (!text && subText) {
            text = subText;
            subText = undefined;
        }

        return () => {
            const children: VNodeArrayChildren = [];

            if (props.item.icon) {
                children.push(h("i", {
                    class: [props.item.icon, { 
                        "fs-3": !!text && !!subText,
                        "pe-2": !!text 
                    }]
                }));
            }

            if (text && subText) {
                children.push(h("div", [
                    h("div", { class: ["lh-1"] }, [text]),
                    h("small", { class: ["lh-1", "text-muted", "d-inline-block"] }, [subText])
                ]));
            }
            else if (text) {
                children.push(h("div", [text]));
            }

            return h("a", {
                href: "#",
                class: ["dropdown-item", { "disabled": props.item.disabled }],
                onClick: (event: Event) => {
                    event.preventDefault();
                    props.item.onClick();

                    if (!props.item.keepOpen) {
                        props.controller.hideMenu();
                    }
                }
            }, 
            [h("div", { class: ["d-flex", "align-items-center"] }, children)]);
        };
    }
});

class DropdownMenu {
    readonly isOpen = ref(false);
    readonly documentClickHandler: (evt: MouseEvent) => void;
    readonly focusInHandler: (evt: FocusEvent) => void;
    popper?: Instance;

    constructor(
        private readonly menuOffset: [number, number],
        private readonly menuPlacement: Placement,
        private readonly fallbackPlacements: Placement[],
        private readonly emit: (event: ComponentEvents, ...args: any[]) => void,
        private readonly getToggleElement: () => Element,
        private readonly getMenuElement: () => HTMLElement) {
        this.documentClickHandler = this.onDocumentClick.bind(this);
        this.focusInHandler = this.onFocusIn.bind(this);
    }

    hideMenu(): void {
        if (this.isOpen.value) {
            this.isOpen.value = false;
            this.disableListeners();
            this.destroyPopper();
            this.emit("hide");
        }
    }

    showMenu(): void {
        if (!this.isOpen.value) {
            this.destroyPopper();

            const options: Partial<Options> = { 
                placement: this.menuPlacement,
                onFirstUpdate: () => this.emit("menu-first-update"),
                modifiers: [{
                    name: "event",
                    enabled: true,
                    phase: "main",
                    fn: ({ state }) => {
                        this.emit("menu", state);
                    }
                }]
            };

            if (this.menuOffset) {
                options.modifiers!.push({
                    name: "offset",
                    options: { offset: this.menuOffset }
                });
            }

            if (this.fallbackPlacements && this.fallbackPlacements.length > 0) {
                options.modifiers!.push({
                    name: "flip",
                    options: { fallbackPlacements: this.fallbackPlacements }
                });
            }

            this.isOpen.value = true;

            this.emit("before-show");

            // need to wait for the menu to get updated (i.e. need to allow the menu's display to change so popper can properly calculate position)
            nextTick(() => {
                this.popper = createPopper(this.getToggleElement(), this.getMenuElement(), options);
                this.popper.update();
                this.enableListeners();
                this.emit("show");
            })
        }
    }

    toggleDropdown(): void {
        if (this.isOpen.value) {
            this.hideMenu();
        }
        else {
            this.showMenu();
        }
    }

    private destroyPopper(): void {
        if (this.popper) {
            this.popper.destroy();
            this.popper = undefined;
        }
    }

    private disableListeners(): void {
        if (typeof document !== undefined) {
            document.removeEventListener("click", this.documentClickHandler, eventListenerOptions);
            document.removeEventListener("focusin", this.focusInHandler, eventListenerOptions);
        }
    }

    private enableListeners(): void {
        if (typeof document !== undefined) {
            document.addEventListener("click", this.documentClickHandler, eventListenerOptions);
            document.addEventListener("focusin", this.focusInHandler, eventListenerOptions);
        }
    }

    private processEventTarget(target: EventTarget): void {
        if (this.popper && 
            !this.getMenuElement().contains(<Node>target) &&
            !this.getToggleElement().contains(<Node>target)) {
                this.hideMenu();
        }
    }

    private onDocumentClick(evt: MouseEvent): void {
        if (evt.target) {
            this.processEventTarget(evt.target);
        }
    }

    private onFocusIn(evt: FocusEvent): void {
        if (evt.target) {
            this.processEventTarget(evt.target);
        }
    }
}

export default defineComponent({
    name: "FFieldDropdown",
    components: {
        FButton,
        DropdownItem 
    },
    emits: ["before-show", "hide", "initialized", "menu", "menu-first-update", "show"],
    props: {
        arrowDisplay: { type: String as PropType<DropdownArrowDisplay>, default: "right" },
        disabled: { type: Boolean, default: false },
        buttonClass: { type: String, default: "" },
        buttonSize: { type: String, default: "normal" },
        buttonStyle: { type: String, default: "muted" },
        buttonType: { type: String, default: "button" },
        buttonVariant: { type: String, default: "primary" },
        buttonShadow: { type: Boolean, default: true },
        fallbackPlacements: { type: Array as PropType<Array<Placement>> },
        items: { type: Array as PropType<Array<IDropdownItem>> },
        menuPlacement: { type: String as PropType<Placement>, default: "bottom-start" },
        menuWidth: { type: String, default: "auto" },
        menuPadding: { type: String, default: "default" },
        menuOffset: { type: Array as PropType<Array<Number>> },
        icon: { type: String },
        title: { type: String }
    },
    setup: (props, context) => {
        const toggle = ref<Element | null>(null);
        const menu = ref<HTMLElement | null>(null);

        const dropdownMenu = new DropdownMenu(
            <[number, number]>props.menuOffset,
            props.menuPlacement,
            props.fallbackPlacements || [],
            context.emit,
            () => <Element>toggle.value,
            () => <HTMLElement>menu.value);

        const controller: IDropdownController = {
            hideMenu: () => dropdownMenu.hideMenu(),
            showMenu: () => dropdownMenu.showMenu(),
            toggleMenu: () => dropdownMenu.toggleDropdown()
        };

        context.emit("initialized", controller);

        return { 
            controller,
            menu, 
            toggle,
            toggleDropdown: () => dropdownMenu.toggleDropdown(),
            getArrowClass: () => ({ "dropdown-arrow-right": props.arrowDisplay === "right" }),
            getArrowIcon: () => ({ "bi-chevron-up": dropdownMenu.isOpen.value, "bi-chevron-down": !dropdownMenu.isOpen.value }),
            getDropdownIcon: () => (props.icon && { [props.icon]: true }),
            getDropdownIconClass: () => ({ "dropdown-icon": true, "pe-1": !!props.title }),
            getDropdownItems: () => props.items || [],
            getMenuClass: () => ({
                "dropdown-menu": true,
                "dropdown-menu-stretch": props.menuWidth === "stretch",
                "p-0": props.menuPadding === "none",
                "show": dropdownMenu.isOpen.value
            }),
            isArrowVisible: () => props.arrowDisplay !== "hidden",
            isIconVisible: () => !!props.icon,
            isOpen: () => dropdownMenu.isOpen.value,
            // prevent the click from 'passing through' the menu div
            onMenuClick: (event: MouseEvent) => event.stopPropagation()
        };
    }
});