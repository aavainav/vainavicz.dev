import { defineComponent, h, PropType } from "vue";
/* import { PersonDropzone } from "../../models/import/person-dropzone"; */
import { NumberFieldModel } from "../../models/number-field";
import { StringFieldModel } from "../../models/string-field";
import { IImportablePerson } from "../../models/import/importable-person";
import { IDraggableItem } from "../../models/import/draggable-item";
import { PersonDropzone } from "../../models/import/person-dropzone";

export default defineComponent({
    name: "FPersonDropzone",
    props: {
        firstName: { type: Object as PropType<PersonDropzone>, required: true },
    },
    render() {
        return h("div", {
            class: ["border", "border-dashed", "bg-light"],
            ondragover: (event: DragEvent) => event.preventDefault(),
            ondrop: (event: DragEvent) => {
                const data = event.dataTransfer?.getData("application/json");

                if (data) {
                    const person: IDraggableItem<IImportablePerson> = JSON.parse(data);
                    this.firstName.setValue(person.data.firstName);
                    //this.middleName?.setValue(person.middleName);
                    this.lastName.setValue(person.data.lastName);
                    this.age?.setValue(person.data.age);
                }
            },
        },
        this.$slots.default && this.$slots.default());
    }
});