import { defineComponent, h, PropType, ref } from "vue";
import { IImportablePerson } from "../../models/import/importable-person";
import { IDraggableItem } from "../../models/import/draggable-item";
import { DropzoneHelper } from "../../models/import/dropzone-helper";
import { PersonDropzone } from "../../models/import/person-dropzone";

export default defineComponent({
    name: "FPersonDropzone",
    emits: ["onDragStart"],
    props: {
        dropzone: { type: Object as PropType<PersonDropzone>, required: true },
    },
    setup() {
        const isValid = ref(true);
        return { isValid };
    },
    render() {
        return h("div", {
            class: [{ "dropzone-disabled": !this.isValid }],
            ondragover: (event: DragEvent) => event.preventDefault(),
            ondrop: (event: DragEvent) => {
                const data = event.dataTransfer?.getData("application/f-importable-person");

                if (data) {
                    const item = JSON.parse(data) as IDraggableItem<IImportablePerson>;

                    if (DropzoneHelper.isValidType<IImportablePerson>(item)) {
                        this.dropzone.onDrop(item.data);
                    }
                }
                //event.currentTarget?.classList.remove("dragging"); // Remove the class on drop
            },
        },
        this.$slots.default && this.$slots.default());
    }
});