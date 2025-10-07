import { defineComponent, h, PropType, VNodeArrayChildren } from "vue";

export type ControlBorderEdge = "all" | "top" | "right" | "bottom" | "left";
export type ControlBorderEdges = ControlBorderEdge | ControlBorderEdge[];
export type ControlBorderStyle = "form" | "wizard";
export type ControlBorderVisibility = "visible" | "hidden";
export type ControlLabelFontWeight = "normal" | "bold";
export type ControlLabelTextCase = "uppercase" | "capitalize" | "none";

/** A field control wraps input and provides support for labels and validation feedback. */
export default defineComponent({
    name: "FFieldControl",
    props: {
        border: { type: String as PropType<ControlBorderVisibility>, default: "visible" },
        /** Defines the edges around the field input. for wizard we can set a single string "bottom".
         * For form based style you can set an array of edges like ["top", "bottom"] or "all" for all edges.
         */
        borderEdges: { type: [String, Array] as PropType<ControlBorderEdges>, default: "all" },
        /** The style of border to use when the border prop is set to "visible". The wizard style will only show a bottom border. 
         * The form style will allow borders on all edges or a subset of edges based on the borderEdges prop.
         */
        borderStyle: { type: String as PropType<ControlBorderStyle>, default: "wizard" },
        description: { type: String },
        /** Feedback message will only work for wizard style fields. Form style fields will display the feedback message in the violation summary component. */
        feedback: { type: String },
        label: { type: String },
        labelFor: { type: String },
        labelFontWeight: { type: String as PropType<ControlLabelFontWeight>, default: "bold" },
        labelTextCase: { type: String as PropType<ControlLabelTextCase>, default: "capitalize" },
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
                class: ["form-label", "ms-1", "mb-0", { 
                    "fw-bold": props.labelFontWeight === "bold",
                    "text-uppercase": props.labelTextCase === "uppercase",
                    "text-capitalize": props.labelTextCase === "capitalize" 
                }]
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

        return h("div", { class: ["position-relative", {
            "border-0": props.border === "hidden",
            "border": props.border === "visible" && props.borderStyle === "form" && props.borderEdges === "all",
            "border-top": props.border === "visible" && props.borderStyle === "form" && props.borderEdges === "top",
            "border-end": props.border === "visible" && props.borderStyle === "form" && props.borderEdges === "right",
            "border-bottom": props.border === "visible" && props.borderStyle === "wizard" || (props.borderStyle === "form" && props.borderEdges === "bottom"),
            "border-start": props.border === "visible" && props.borderStyle === "form" && props.borderEdges === "left",
        }] }, children);
    }
});