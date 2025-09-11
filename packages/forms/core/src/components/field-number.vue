<template>
    <div class="form-floating">
        <input 
            :id="props.fieldModel.id"
            type="number" 
            class="form-control border-start-0 border-top-0 border-end-0 border-2 rounded-0"
            @change="handleChange"
            placeholder="0" />
        <label :for="props.fieldModel.id">{{ props.fieldModel.label }}</label>
    </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import FieldModel, { FieldType } from '../models/field';
import { useFormStore } from '../stores/form';
import { ifNullOrUndefined } from "../utilities/throw";
import { validateFieldType } from '../utilities/type-validation';

interface IFieldNumberProps {
    fieldModel: FieldModel<FieldType.Number>;
}

const props = defineProps<IFieldNumberProps>();
try {
    ifNullOrUndefined(props.fieldModel, "field-number component requires a field model prop.");
    validateFieldType(props.fieldModel, FieldType.Number);
} catch (error) {
    console.error("Validation error:", error);

    const router = useRouter();
    router.push({ name: "error" });
}

const formStore = useFormStore();

function handleChange(event: Event) {
    const target = event.target as HTMLInputElement;
    formStore.updateFieldValue(props.fieldModel, target.value);
} 
</script>