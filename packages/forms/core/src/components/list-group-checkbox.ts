import { defineComponent, h } from "vue";
import FFieldCheckbox, { handleInput } from "./field-checkbox";
import FFieldControl from "./field-control";
import ListGroupItem from "./list-group-item";

export default defineComponent({
    name: "FListGroupCheckbox",
    props: {
        id: { type: String },
        disabled: { type: Boolean, default: false },
        label: { type: String },
        description: { type: String },
        // the prop for Vue v-model to bind to -- Vue supports a boolean or array for an input checkbox
        modelValue: { type: [Array, Boolean] },
        // the HTML input element's value attribute for the checkbox
        value: { type: String },
        checked: { type: Boolean, default: false },
        indeterminate: { type: Boolean, default: false },
        strong: { type: Boolean, default: false }
    },
    setup: (props, context) => () => h(ListGroupItem, {
        id: props.id,
        disabled: props.disabled,
        href: "#",
        preventDefault: true,
        onClick: () => {
            // when the list item is clicked toggle the checkbox
            const checked = Array.isArray(props.modelValue)
                ? props.modelValue.includes(props.value)
                : <boolean>props.modelValue;

            handleInput(context.emit, !checked, props.modelValue, props.value);
        } 
    }, {
        default: () => h(FFieldControl, { description: props.description }, {
            default: () => h(FFieldCheckbox, {
                class: ["list-group-checkbox"],
                label: props.label,
                modelValue: props.modelValue,
                value: props.value,
                checked: props.checked,
                indeterminate: props.indeterminate,
                strong: props.strong
            },
            context.slots)
        })
    })
});