<template>
    <div class="form-check">
        <input 
            class="form-check-input" 
            :id="props.fieldModel?.id" 
            type="checkbox" 
            :checked="Boolean(props.fieldModel?.value)"
            @input="(e: Event) => {
                if (props.fieldModel) {
                    formStore.updateFieldValue(props.fieldModel, (e.target as HTMLInputElement).checked);
                }
            }">
        <label class="form-check-label" :for="props.fieldModel?.id">
        {{ props.fieldModel?.label }}
  </label>
</div>
</template>

<script setup lang="ts">
import { onBeforeMount } from "vue";
import { useRouter } from "vue-router";
import FieldModel, { FieldType } from "../models/field";
import { useFormStore } from "../stores/form";
import { ifUndefined } from "../utilities/throw";
import { validateFieldType } from "../utilities/type-validation";

interface IFieldBooleanProps {
    fieldModel: FieldModel<FieldType.Boolean> | undefined;
}

const props = defineProps<IFieldBooleanProps>();
const router = useRouter();
const formStore = useFormStore();

onBeforeMount(async () => {
    try {
        ifUndefined(props.fieldModel, "field-boolean component requires a field model prop.");
        validateFieldType(props.fieldModel, FieldType.Boolean);
    } catch (error) {
        console.error("Validation error:", error);
        await router.push({ name: "error" });
    }
});
</script>
