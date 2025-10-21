import { defineComponent, h, PropType, VNodeArrayChildren } from "vue";

// TODO: Implement label positioning.
export type CheckboxLabelPosition = "top" | "right" | "bottom" | "left";
export type CheckboxType = "checkbox" | "radio";
type Emit = (event: "input" | "update:modelValue", ...args: any[]) => void;

export function handleInput(emit: Emit, checked: boolean, modelValue?: Array<any> | Boolean, value?: string): void {
    if (typeof modelValue === "boolean") {
        emitInput(emit, checked);
    }
    else if (Array.isArray(modelValue)) {
        if (checked) {
            emitInput(emit, [...modelValue, value]);
        }
        else {
            emitInput(emit, modelValue.filter(item => item !== value));
        }
    }
}

export function isChecked(modelValue: Array<any> | Boolean, value?: string): boolean {
    if (Array.isArray(modelValue)) {
        return !!value && modelValue.includes(value);
    }

    if (typeof modelValue === "boolean") {
        return modelValue;
    }

    return false;
}

function emitInput(emit: Emit, value: boolean | boolean[]): void {
    emit("update:modelValue", value);
    emit("input", value);
}

export default defineComponent({
    name: "FFieldCheckbox",
    emits: ["input", "update:modelValue"],
    props: {
        id: { type: String },
        type: { type: String as PropType<CheckboxType>, default: "checkbox" },
        inputClass: { type: String, default: "" },
        label: { type: String },
        /**
         * Not implemented yet.
         */
        labelPosition: { type: String as PropType<CheckboxLabelPosition>, default: "right" },
        // the prop for Vue v-model to bind to -- Vue supports a boolean or array for an input checkbox
        modelValue: { type: [Array, Boolean] },
        // the HTML input element's value attribute for the checkbox
        value: { type: String },
        checked: { type: Boolean, default: false },
        indeterminate: { type: Boolean, default: false },
        disabled: { type: Boolean, default: false },
        switch: { type: Boolean, default: false }
    },
    setup: (props, context) => () => {
        const children: VNodeArrayChildren = [];
        const slot = context.slots.default && context.slots.default();
        const labelContent = slot && slot.length ? slot : props.label || "";

        children.push(h("input", {
            id: props.id, 
            type: props.type,
            // if there is no label remove the margin that gets applied to the input
            class: ["form-check-input", "border-2", "border-dark", "rounded-0", { "ms-0": !labelContent }, ...props.inputClass.split(" ")],
            checked: props.checked || isChecked(<any>props.modelValue, props.value),
            indeterminate: props.indeterminate,
            disabled: props.disabled,
            value: props.value,
            onInput: (event: InputEvent) => handleInput(
                context.emit, 
                (<HTMLInputElement>event.target).checked, 
                props.modelValue, 
                props.value)
        }));

        if (labelContent) {
            children.push(h("label", { for: props.id, class: ["form-check-label"] }, labelContent));
        }

        // if there is no label we need to also remove the padding that gets applied to the parent div
        return h("div", { class: ["form-check", { "form-switch": props.switch, "ps-0": !labelContent }] }, children);
    }
});