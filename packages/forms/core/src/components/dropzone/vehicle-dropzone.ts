import { defineComponent, h, PropType } from "vue";
import { VehicleDropzone } from "../../models/import/vehicle-dropzone";

export default defineComponent({
    name: "FVehicleDropzone",
    props: {
        dropzone: { type: Object as PropType<VehicleDropzone>, required: true },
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