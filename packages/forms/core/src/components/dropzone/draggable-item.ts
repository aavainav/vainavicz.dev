import { defineComponent, h, PropType } from "vue";
import { dragAndDropEventsEmitter } from "../../events/drag-and-drop-events";
import { IDraggableItem } from "../../models/import/draggable-item";
import { IImportablePerson } from "../../models/import/importable-person";
import { IImportableVehicle } from "../../models/import/importable-vehicle";

export default defineComponent({
    name: "FDraggableItem",
    props: {
        itemData: { type: Object as PropType<IDraggableItem<IImportablePerson | IImportableVehicle>>, required: true },
    },
    setup(props) {
        // TODO: Instead of using an event emitter, consider using services.
        const handleDragStart = (event: DragEvent) => {
            if (event.dataTransfer) {
                const dataType = `application/f-importable-${props.itemData.type}`;
                event.dataTransfer.setData(dataType, JSON.stringify(props.itemData));
                
                dragAndDropEventsEmitter.emit("drag-start", props.itemData);
            }
        };

        const handleDragEnd = (event: DragEvent) => {
            dragAndDropEventsEmitter.emit("drag-end", { success: false });
        };

        return { handleDragStart, handleDragEnd };
    },
    render() {
        return h("div", {
            draggable: "true",
            ondragstart: this.handleDragStart,
            ondragend: this.handleDragEnd,
        },
        this.$slots.default && this.$slots.default());
    }
});