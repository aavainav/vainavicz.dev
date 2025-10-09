import { defineComponent, h, PropType } from "vue";

export type BorderEdge = "all" | "top" | "right" | "bottom" | "left";
export type BorderEdges = BorderEdge | BorderEdge[];
export type BorderVisibility = "visible" | "hidden";

interface IBorderFormatHandler {
    getBorderEdges: (edges: BorderEdges) => Record<string, boolean>;
}

class BorderFormatHandler implements IBorderFormatHandler {
    getBorderEdges(edges: BorderEdges): Record<string, boolean> {
        const allEdges: BorderEdges = ["top", "right", "bottom", "left"];
        const map: Record<string, boolean> = {};

        allEdges.forEach(edge => {
            map[edge] = edges === "all" || (Array.isArray(edges) && edges.includes(edge));
        });

        return map;
    }
}

export default defineComponent({
    name: "FBorder",
    props: {
        border: { type: String as PropType<BorderVisibility>, default: "visible" },
        /** Defines the edges around the field input. for wizard we can set a single string "bottom".
         * For form based style you can set an array of edges like ["top", "bottom"] or "all" for all edges.
         * Use the `:` binding when passing an array. Example: :border-edges="['top', 'bottom']"
         * Note: The default value is "all".
         */
        borderEdges: { type: [String, Array] as PropType<BorderEdges>, default: "all" },
        padding: { type: String, default: "2" }
    },
    setup: (props, context) => () => { 
        const children = context.slots.default && context.slots.default() || [];
        const borderHandler = new BorderFormatHandler();
        const borderEdgesMap = borderHandler.getBorderEdges(props.borderEdges);

        return h("div", {
            class: ["border-dark", {
                "border-0": props.border === "hidden",
                "border": props.border === "visible" && props.borderEdges === "all",
                "border-top": borderEdgesMap.top,
                "border-right": borderEdgesMap.right,
                "border-bottom": borderEdgesMap.bottom,
                "border-left": borderEdgesMap.left
            }]
        },
        children);
    }
});   