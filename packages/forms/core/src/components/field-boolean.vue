<template>
    <div class="form-check">
        <input 
            class="form-check-input" 
            :id="fieldModel.id" 
            type="checkbox" 
            :checked="Boolean(fieldModel.value)"
            @change="(e: Event) => formStore.updateFieldValue(props.fieldModel, (e.target as HTMLInputElement).checked)">
        <label class="form-check-label" :for="fieldModel.id">
        {{ fieldModel.label }}
  </label>
</div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import FieldModel, { FieldType } from '../models/field';
import { useFormStore } from '../stores/form';
import { ifNullOrUndefined } from "../utilities/throw";
import { validateFieldType } from '../utilities/type-validation';

interface IFieldBooleanProps {
    fieldModel: FieldModel<FieldType.Boolean>;
}

const props = defineProps<IFieldBooleanProps>();
const formStore = useFormStore();

try {
    ifNullOrUndefined(props.fieldModel, "field-boolean component requires a field model prop.");
    validateFieldType(props.fieldModel, FieldType.Boolean);
} catch (error) {
    console.error("Validation error:", error);

    const router = useRouter();
    router.push({ name: "error" });
}
</script>