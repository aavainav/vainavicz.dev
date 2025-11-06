import { defineComponent, h, PropType } from "vue";
/* import { PersonDropzone } from "../../models/import/person-dropzone"; */
/* import { NumberFieldModel } from "../../models/number-field";
import { StringFieldModel } from "../../models/string-field"; */
import { IImportablePerson } from "../../models/import/importable-person";
import { IDraggableItem } from "../../models/import/draggable-item";
import { PersonDropzone } from "../../models/import/person-dropzone";

export default defineComponent({
    name: "FPersonDropzone",
    props: {
        dropzone: { type: Object as PropType<PersonDropzone>, required: true },
    },
    render() {
        return h("div", {
            class: ["border", "border-dashed", "bg-light"],
            ondragover: (event: DragEvent) => event.preventDefault(),
            ondragenter: (event: DragEvent) => {
                event.preventDefault();
                const target = event.currentTarget as HTMLElement; // Assert the type
                target.classList.add("dragging");
            },
            ondragleave: (event: DragEvent) => {
                event.preventDefault();
                //event.currentTarget?.classList.remove("dragging");
            },
            ondrop: (event: DragEvent) => {
                const data = event.dataTransfer?.getData("application/json");

                if (data) {
                    const item = JSON.parse(data) as IDraggableItem<IImportablePerson>;

                    this.dropzone.onDrop(item.data);
                }
                //event.currentTarget?.classList.remove("dragging"); // Remove the class on drop
            },
        },
        this.$slots.default && this.$slots.default());
    }
});