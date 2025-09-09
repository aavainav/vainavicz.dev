<template>
    <div class="form-floating mb-3">
        <input 
            :id="props.fieldModel.id"
            class="form-control"
            :value="fieldModel.value"
            @change="(e: Event) => formStore.updateFieldValue(props.fieldModel, (e.target as HTMLInputElement).value)"
            placeholder=""
        />
        <label :for="props.fieldModel.id">{{ props.fieldModel.label }}</label>     
    </div>
</template>

<script setup lang="ts">
// @name FieldString
import { useRouter } from "vue-router";
import FieldModel, { FieldType } from '../models/field';
import { useFormStore } from '../stores/form';
import { validateFieldType } from '../utilities/type-validation';

interface IFieldStringProps {
    fieldModel: FieldModel<FieldType.String>;
}

const props = defineProps<IFieldStringProps>();
try {
    validateFieldType(props.fieldModel, FieldType.String);
} catch (error) {
    console.error("Validation error:", error);

    const router = useRouter();
    router.push({ name: "error" });
}

const formStore = useFormStore();
</script>