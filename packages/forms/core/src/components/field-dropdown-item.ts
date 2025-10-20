import { defineComponent, PropType, VNodeArrayChildren, h } from "vue";
import { IDropdownController } from "./field-dropdown";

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

export default defineComponent({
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