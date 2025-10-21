import { defineComponent, h, PropType, VNodeArrayChildren } from "vue";

export type ControlBorderEdge = "all" | "top" | "right" | "bottom" | "left";
export type ControlBorderEdges = ControlBorderEdge | ControlBorderEdge[];
// TODO: support "wizard" style borders that only have a bottom border.
export type ControlBorderStyle = "form" | "wizard";
export type ControlBorderVisibility = "visible" | "hidden";
export type ControlLabelFontWeight = "normal" | "bold";
export type ControlLabelTextCase = "uppercase" | "capitalize" | "none";

interface IControlBorderFormatHandler {
    getBorderEdges: (edges: ControlBorderEdges) => Record<string, boolean>;
}

class ControlBorderFormatHandler implements IControlBorderFormatHandler {
    getBorderEdges(edges: ControlBorderEdges): Record<string, boolean> {
        const allEdges: ControlBorderEdges = ["top", "right", "bottom", "left"];
        const map: Record<string, boolean> = {};

        allEdges.forEach(edge => {
            map[edge] = edges === "all" || (Array.isArray(edges) && edges.includes(edge));
        });

        return map;
    }
}

/** A field control wraps input and provides support for labels and validation feedback. */
export default defineComponent({
    name: "FFieldControl",
    props: {
        border: { type: String as PropType<ControlBorderVisibility>, default: "visible" },
        /** Defines the edges around the field input. for wizard we can set a single string "bottom".
         * For form based style you can set an array of edges like ["top", "bottom"] or "all" for all edges.
         * Use the `:` binding when passing an array. Example: :border-edges="['top', 'bottom']"
         * Note: The default value is "all".
         */
        borderEdges: { type: [String, Array] as PropType<ControlBorderEdges>, default: "all" },
        /** The style of border to use when the border prop is set to "visible". */
        borderStyle: { type: String as PropType<ControlBorderStyle>, default: "form" },
        description: { type: String },
        /** Feedback message will only work for wizard style fields. Form style fields will display the feedback message in the violation summary component. */
        feedback: { type: String },
        label: { type: String },
        labelFor: { type: String },
        labelFontWeight: { type: String as PropType<ControlLabelFontWeight>, default: "normal" },
        labelTextCase: { type: String as PropType<ControlLabelTextCase>, default: "uppercase" },
        required: { type: Boolean, default: false },
        invalid: { type: Boolean, default: false },
        valid: { type: Boolean, default: false }
    },
    setup: (props, context) => () => { 
        const children: VNodeArrayChildren = context.slots.default && context.slots.default() || [];

        const borderHandler = new ControlBorderFormatHandler();
        const borderEdgesMap = borderHandler.getBorderEdges(props.borderEdges);

        if (props.label) {
            const label: VNodeArrayChildren = props.required 
                ? [`${props.label} `, h("span", { class: ["text-danger"] }, "*")]
                : [props.label];

            children.unshift(h("label", {
                for: props.labelFor,
                class: ["form-label", "position-absolute", "ms-1", "mb-0", "fs-6", { 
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
            // TODO: move description to outside the border.
            children.push(h("small", {
                class: ["form-text", "text-muted", "d-inline-block"]
            },
            props.description));
        }

        return h("div", { class: ["position-relative border-dark", {
            "border-0": props.border === "hidden",
            "border-dark": props.border === "visible" && props.borderEdges === "all",
            "border-top": props.border === "visible" && borderEdgesMap.top,
            "border-end": props.border === "visible" && borderEdgesMap.right,
            "border-bottom": props.border === "visible" && borderEdgesMap.bottom,
            "border-start": props.border === "visible" && borderEdgesMap.left
        }] }, children);
    }
});