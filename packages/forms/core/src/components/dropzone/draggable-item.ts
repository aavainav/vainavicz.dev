import { defineComponent, h, PropType } from "vue";
import { DragAndDropEvents } from "../../events/drag-and-drop-events";
import { IDraggableItem } from "../../models/import/draggable-item";
import { IImportablePerson } from "../../models/import/importable-person";
import { IImportableVehicle } from "../../models/import/importable-vehicle";

export default defineComponent({
    name: "FDraggableItem",
    props: {
        itemData: { type: Object as PropType<IDraggableItem<IImportablePerson | IImportableVehicle>>, required: true },
    },
    setup(props) {
        const dragAndDropEvents = new DragAndDropEvents();
        const handleDragStart = (event: DragEvent) => {
            if (event.dataTransfer) {
                const dataType = `application/f-importable-${props.itemData.type}`;
                event.dataTransfer.setData(dataType, JSON.stringify(props.itemData));
                
                dragAndDropEvents.emitDragStart(props.itemData);
            }
        };
        return { handleDragStart };
    },
    render() {
        return h("div", {
            draggable: "true",
            ondragstart: this.handleDragStart,
        },
        this.$slots.default && this.$slots.default());
    }
});