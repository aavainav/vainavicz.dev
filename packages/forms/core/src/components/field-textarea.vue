<template>
    <div class="mb-3">
        <label :for="`textarea-${props.fieldModel?.id}`" class="form-label">Example textarea</label>
        <textarea class="form-control" :id="`textarea-${props.fieldModel?.id}`" rows="3"></textarea>
    </div>
</template>

<script lang="ts" setup>
import FieldModel, { FieldType } from '../models/field';

interface IFieldTextAreaProps {
    readonly fieldModel: FieldModel<FieldType.String> | undefined;
}

const props = defineProps<IFieldTextAreaProps>();
</script>

<style scoped></style>