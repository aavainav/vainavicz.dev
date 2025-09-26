<template>
    <div v-if="isValid" class="position-relative border border-dark" :class="props.customClasses">
        <slot />
    </div>
    <div v-else>
        <span class="text-danger fst-italic">
            <i class="bi bi-exclamation-circle"></i> Error! Field model is undefined.
        </span>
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