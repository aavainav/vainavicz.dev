<template>
    <div class="form-check">
        <input class="form-check-input" type="checkbox" :checked="Boolean(fieldModel.value)" :id="fieldModel.id" @change="handleChange">
        <label class="form-check-label" :for="fieldModel.id">
        {{ fieldModel.label }}
  </label>
</div>
</template>

<script setup lang="ts">
import { onBeforeMount } from 'vue';
import { FieldModel, FieldType } from '../models/field';
import { useFormStore } from '../stores/form';
import { validateFieldType } from '../utilities/type-validation';

interface IFieldBooleanProps {
    fieldModel: FieldModel<FieldType.Boolean>;
}

const props = defineProps<IFieldBooleanProps>();
const formStore = useFormStore();

onBeforeMount(() => {
    validateFieldType(props.fieldModel, FieldType.Boolean);
});

function handleChange(event: Event) {
    const target = event.target as HTMLInputElement;
    formStore.updateFieldValue(props.fieldModel, target.checked);
}
</script>