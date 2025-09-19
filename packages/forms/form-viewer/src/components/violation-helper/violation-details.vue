<template>
    <li class="list-group-item list-group-item-action">
        <a href="#" class="text-decoration-none" @click.prevent="props.violation.field.id && SetFocusToField(props.violation.field.id)">
            <strong>Field ID:</strong> {{ props.violation.field.title }}<br />
            <p><strong>Message:</strong> {{ props.violation.message }}</p>
        </a>
    </li>
</template>

<script setup lang="ts">
// @name ViolationHelper
import { IRuleViolation } from "@forms/core";
import { useFormStore } from "@forms/core";

interface IViolationDetailsProps {
    violation: IRuleViolation;
}

const props = defineProps<IViolationDetailsProps>();

function SetFocusToField(fieldId: string): void {
    const formStore = useFormStore();
    const entry = formStore.getFieldMap.get(fieldId);
    if (entry?.input) {
        entry.input.focus();
    }
}
</script>