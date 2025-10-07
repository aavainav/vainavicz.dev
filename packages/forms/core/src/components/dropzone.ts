import { defineComponent, h } from "vue";

export default defineComponent({
    name: "FFieldDropzone",
    props: {
        ondrop: { type: Function as unknown as () => (event: DragEvent) => void },
    },
    render() {
        return h("div", {
            class: ["border", "border-dashed", "rounded", "p-3", "text-center", "bg-light"],
            ondrop: this.ondrop,
        },
        this.$slots.default && this.$slots.default());
    }
});