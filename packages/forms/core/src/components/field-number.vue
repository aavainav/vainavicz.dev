<template>
    <FieldContainer class="form-floating" :fieldModel="props.fieldModel">
        <input 
            :id="props.fieldModel?.id"
            type="number" 
            class="form-control border-start-0 border-top-0 border-end-0 border-2 rounded-0"
            @input="(e: Event) => {
                if (props.fieldModel) {
                    formStore.updateFieldValue(props.fieldModel, (e.target as HTMLInputElement).value);
                }
            }"
            placeholder="0" />
        <label :for="props.fieldModel?.id">{{ props.fieldModel?.title }}</label>
    </FieldContainer>
</template>

<script setup lang="ts">
import { onBeforeMount } from "vue";
import { useRouter } from "vue-router";
import FieldContainer from "./field-container.vue";
import FieldModel, { FieldType } from "../models/field";
import { useFormStore } from "../stores/form";
import { ifUndefined } from "../utilities/throw";
import { validateFieldType } from "../utilities/type-validation";

interface IFieldNumberProps {
    fieldModel: FieldModel<FieldType.Number> | undefined;
}

const props = defineProps<IFieldNumberProps>();
const router = useRouter();
const formStore = useFormStore();

// TODO
onBeforeMount(async () => {
    try {
        ifUndefined(props.fieldModel, "", "field-number component requires a field model prop.");
        validateFieldType(props.fieldModel, FieldType.Number);
    } catch (error) {
        console.error("[FieldModel<Field.Number>]:", error);
        await router.push({ name: "error" });
    }
});
</script>