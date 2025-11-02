<template>
    <li 
        class="list-group-item list-group-item-action">
        <a href="#" class="text-decoration-none">
            <div class="d-flex align-items-center">
                <i class="bi me-3 align-self-center text-danger" :class="{ 'bi-exclamation-triangle': props.violation.severity === RuleViolationSeverity.Warning, 'bi-exclamation-circle': props.violation.severity === RuleViolationSeverity.Error }"></i>
                <div>
                    <small class="fw-semibold me-2">{{ props.violation.field.label }}</small><br />
                    <small class="fst-italic w-100">{{ props.violation.message }}</small>
                </div>
            </div>
        </a>
    </li>
</template>

<script setup lang="ts">
import { IRuleViolation, RuleViolationSeverity } from "@forms/core";

interface IViolationDetailsProps {
    violation: IRuleViolation;
}

const props = defineProps<IViolationDetailsProps>();
</script>