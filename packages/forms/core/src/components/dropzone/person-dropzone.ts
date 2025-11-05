import { defineComponent, h, PropType } from "vue";
import { PersonDropzone } from "../../models/import/person-dropzone";

export default defineComponent({
    name: "FPersonDropzone",
    props: {
        dropzone: { type: Object as PropType<PersonDropzone>, required: true },
    },
    render() {
        return h("div", {
            class: ["border", "border-dashed", "rounded", "p-3", "text-center", "bg-light"],
            ondragover: (event: DragEvent) => event.preventDefault(),
            ondrop: this.dropzone.onDrop,
        },
        this.$slots.default && this.$slots.default());
    }
});