<template>
    <div v-if="isValid" class="position-relative border border-dark" :class="props.customClasses">
        <slot />
    </div>
    <div v-else>
        <div class="error">
            <h2>Error</h2>
            <p>An unexpected error occurred. Please try again later.</p>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import FieldModel, { FieldTypeMap, FieldType } from "../models/field";

interface IFieldContainerProps {
    fieldModel: FieldModel<FieldTypeMap[FieldType]> | undefined;
    customClasses?: Array<string>;
}

const props = defineProps<IFieldContainerProps>();
const isValid = computed(() => !!props.fieldModel);
</script>