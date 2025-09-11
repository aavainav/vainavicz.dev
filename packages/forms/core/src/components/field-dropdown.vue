<template>
    <div class="form-floating">
        <select 
            :id="props.fieldModel.id"
            class="form-select border-start-0 border-top-0 border-end-0 border-2 fw-bold rounded-0"
            :aria-label="props.fieldModel.label"
            :value="props.fieldModel.value"
            @change="(e: Event) => formStore.updateFieldValue(props.fieldModel, (e.target as HTMLSelectElement).value)">
            <option value=""><!--Empty option--></option>
            <option v-if="props.fieldModel.options.length > 0" v-for="option in props.fieldModel.options" :key="option.value" :value="option.value">
                {{ option.label }}
            </option>
            <option v-else disabled>No options available</option>
        </select>
        <label :for="props.fieldModel.id">{{ props.fieldModel.label }}</label>
    </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import { useFormStore } from "../stores/form";
import { FieldType } from "../models/field";
import FieldDropdownModel from "../models/fields/field-dropdown";
import { ifNullOrUndefined } from "../utilities/throw";
import { validateFieldType } from "../utilities/type-validation";

interface IFieldDropdownProps {
    fieldModel: FieldDropdownModel
}

const props = defineProps<IFieldDropdownProps>();

try {
    ifNullOrUndefined(props.fieldModel, "field-dropdown component requires a field model prop.");
    validateFieldType(props.fieldModel, FieldType.Dropdown);
} catch (error) {
    console.error("Validation error:", error);

    const router = useRouter();
    router.push({ name: "error" });
}

const formStore = useFormStore();
</script>