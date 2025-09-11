<template>
    <div class="mb-2">
        <label class="form-label" :for="props.fieldModel.id">{{ props.fieldModel.label }}</label>
        <input 
            :id="props.fieldModel.id"
            class="form-control border-start-0 border-top-0 border-end-0 border-3 fw-bold rounded-0"
            :value="fieldModel.value"
            @input="(e: Event) => formStore.updateFieldValue(props.fieldModel, (e.target as HTMLInputElement).value)"
            placeholder=""
        />
    </div>
</template>

<script setup lang="ts">
// @name FieldString
import { useRouter } from "vue-router";
import FieldModel, { FieldType } from '../models/field';
import { useFormStore } from '../stores/form';
import { ifNullOrUndefined } from "../utilities/throw";
import { validateFieldType } from '../utilities/type-validation';

interface IFieldStringProps {
    fieldModel: FieldModel<FieldType.String>;
}

const props = defineProps<IFieldStringProps>();
try {
    ifNullOrUndefined(props.fieldModel, "field-string component requires a field model prop.");
    validateFieldType(props.fieldModel, FieldType.String);
} catch (error) {
    console.error("Validation error:", error);

    const router = useRouter();
    router.push({ name: "error" });
}

const formStore = useFormStore();
</script>

<style scoped>
.form-control:focus {
    box-shadow: none;
    border-color: #383838;
}
</style>