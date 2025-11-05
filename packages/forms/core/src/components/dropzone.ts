import { defineComponent, h } from "vue";

export default defineComponent({
    name: "FDropzone",
    props: {
        ,
    },
    render() {
        return h("div", {
            class: ["border", "border-dashed", "rounded", "p-3", "text-center", "bg-light"],
            ondragover: (event: DragEvent) => event.preventDefault(),
            ondrop: this.ondrop,
        },
        this.$slots.default && this.$slots.default());
    }
});