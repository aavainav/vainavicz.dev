import { defineComponent, h, VNodeArrayChildren } from "vue";

/** A field control wraps input and provides support for labels and validation feedback. */
export default defineComponent({
    name: "FFieldControl",
    props: {
        description: { type: String },
        feedback: { type: String },
        label: { type: String },
        labelFor: { type: String },
        required: { type: Boolean, default: false },
        invalid: { type: Boolean, default: false },
        valid: { type: Boolean, default: false }
    },
    setup: (props, context) => () => {
        const children: VNodeArrayChildren = context.slots.default && context.slots.default() || [];

        if (props.label) {
            const label: VNodeArrayChildren = props.required 
                ? [`${props.label} `, h("span", { class: ["text-danger"] }, "*")]
                : [props.label];

            children.unshift(h("label", {
                for: props.labelFor,
                class: ["form-label"]
            },
            label));
        }

        if (props.feedback) {
            children.push(h("div", {
                class: [{
                    // default the feedback to invalid if neither are specified
                    "invalid-feedback": props.invalid || !props.valid,
                    "valid-feedback": props.valid
                }]
            },
            props.feedback));
        }
        else if (props.description) {
            children.push(h("small", {
                class: ["form-text", "text-muted", "d-inline-block"]
            },
            props.description));
        }

        return h("div", children);
    }
});