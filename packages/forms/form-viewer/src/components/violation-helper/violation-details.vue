<template>
    <li 
        class="list-group-item list-group-item-action" 
        :class="{
            'bg-transparent': !props.violation.field.hasFocus,
            'bg-white': props.violation.field.hasFocus,
        }">
        <a href="#" class="text-decoration-none" @click.prevent="props.violation.field.id && formStore.setFocusToField(props.violation.field.id)">
            <div class="d-flex align-items-center">
                <i class="bi me-3 align-self-center text-danger" :class="{'bi-exclamation-triangle': props.violation.severity === RuleViolationSeverity.Warning, 'bi-exclamation-circle': props.violation.severity === RuleViolationSeverity.Error}"></i>
                <div>
                    <small class="text-muted fw-semibold me-2">{{ props.violation.field.title }}</small><br />
                    <small class="text-muted fst-italic w-100">{{ props.violation.message }}</small>
                </div>
            </div>
        </a>
    </li>
</template>

<script setup lang="ts">
// @name ViolationHelper
import { IRuleViolation, RuleViolationSeverity, useFormStore } from "@forms/core";

interface IViolationDetailsProps {
    violation: IRuleViolation;
}

const props = defineProps<IViolationDetailsProps>();
const formStore = useFormStore();
</script>

<style scoped>

</style>