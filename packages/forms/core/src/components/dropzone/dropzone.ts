import { defineComponent, h, PropType, ref } from "vue";
import { dragAndDropEventsEmitter } from "../../events/drag-and-drop-events";
import { IDraggableItem, DraggableItemType } from "../../models/import/draggable-item";
import { Dropzone } from "../../models/import/dropzone";
import { DropzoneHelper } from "../../models/import/dropzone-helper";
import { IImportablePerson } from "../../models/import/importable-person";
import { IImportableVehicle } from "../../models/import/importable-vehicle";

export default defineComponent({
    name: "FDropzone",
    props: {
        dropzone: { type: Object as PropType<Dropzone<IImportablePerson | IImportableVehicle>>, required: true },
        type: { type: String as PropType<DraggableItemType>, required: true },
    },
    setup(props) {
        const isDragging = ref(false);
        const isValid = ref(true);

        dragAndDropEventsEmitter.on("drag-start", (item: IDraggableItem<IImportablePerson | IImportableVehicle>) => {
            isDragging.value = true;

            props.dropzone.setIsValid(item.type === props.type);
            isValid.value = item.type === props.type;
        });

        dragAndDropEventsEmitter.on("drag-end", () => {
            isDragging.value = false;

            props.dropzone.setIsValid(true);
            isValid.value = true;
        });

        return { isDragging, isValid };
    },
    render() {
        return h("div", {
            class: [{ "dropzone-dragging": this.isDragging, "dropzone-invalid": !this.isValid }],
            ondragover: (event: DragEvent) => event.preventDefault(),
            ondrop: (event: DragEvent) => {
                const data = event.dataTransfer?.getData(`application/f-importable-${this.type}`);

                if (data) {
                    const item = JSON.parse(data) as IDraggableItem<IImportablePerson | IImportableVehicle>;

                    if (DropzoneHelper.isValidType<IImportablePerson>(item as IDraggableItem<IImportablePerson>)) {
                        this.dropzone.onDrop(item.data);
                    } else if (DropzoneHelper.isValidType<IImportableVehicle>(item as IDraggableItem<IImportableVehicle>)) {
                        this.dropzone.onDrop(item.data);
                    }
                }
            },
        },
        this.$slots.default && this.$slots.default());
    }
});