<template>
    <li 
        class="list-group-item list-group-item-action" 
        :class="{
            'bg-white': props.violation.field.hasFocus && !formViewerStore.isInNightMode,
            'bg-secondary text-white': props.violation.field.hasFocus && formViewerStore.isInNightMode,
        }">
        <a href="#" class="text-decoration-none" @click.prevent="props.violation.field.id && formStore.setFocusToField(props.violation.field.id)">
            <div class="d-flex align-items-center">
                <i class="bi me-3 align-self-center text-danger" :class="{'bi-exclamation-triangle': props.violation.severity === RuleViolationSeverity.Warning, 'bi-exclamation-circle': props.violation.severity === RuleViolationSeverity.Error}"></i>
                <div>
                    <small class="fw-semibold me-2" :class="{'text-white': formViewerStore.isInNightMode }">{{ props.violation.field.title }}</small><br />
                    <small class="fst-italic w-100" :class="{'text-white': formViewerStore.isInNightMode }">{{ props.violation.message }}</small>
                </div>
            </div>
        </a>
    </li>
</template>

<script setup lang="ts">
// @name ViolationHelper
import { IRuleViolation, RuleViolationSeverity, useFormStore } from "@forms/core";
import { useFormViewerStore } from "../../stores/form-viewer";

interface IViolationDetailsProps {
    violation: IRuleViolation;
}

const props = defineProps<IViolationDetailsProps>();
const formStore = useFormStore();
const formViewerStore = useFormViewerStore();
</script>