import { defineComponent, h, PropType, ref } from "vue";
import { IImportableVehicle } from "../../models/import/importable-vehicle";
import { IDraggableItem } from "../../models/import/draggable-item";
import { VehicleDropzone } from "../../models/import/vehicle-dropzone";

export default defineComponent({
    name: "FVehicleDropzone",
    props: {
        dropzone: { type: Object as PropType<VehicleDropzone>, required: true },
    },
    setup() {
        const isValid = ref(true);
        return { isValid };
    },
    render() {
        return h("div", {
            class: [{ "dropzone-disabled": !this.isValid }],
            ondragover: (event: DragEvent) => event.preventDefault(),
            ondragenter: (event: DragEvent) => {
                event.preventDefault();
                const dataTransferTypes = event.dataTransfer?.types;
                this.isValid = dataTransferTypes?.includes("application/f-importable-vehicle") ?? false;
            },
            ondragleave: (event: DragEvent) => {
                event.preventDefault();
                const relatedTarget = event.relatedTarget as HTMLElement | null;
                const target = event.currentTarget as HTMLElement;

                if (!relatedTarget || !target.contains(relatedTarget)) {
                    // Only reset validity if the drag is leaving the entire dropzone
                    this.isValid = true;
                }
            },
            ondrop: (event: DragEvent) => {
                const data = event.dataTransfer?.getData("application/f-importable-vehicle");

                if (data) {
                    const item = JSON.parse(data) as IDraggableItem<IImportableVehicle>;

                    this.dropzone.onDrop(item.data);
                }
                //event.currentTarget?.classList.remove("dragging"); // Remove the class on drop
            },
        },
        this.$slots.default && this.$slots.default());
    }
});