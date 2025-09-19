<template>
    <li class="list-group-item list-group-item-action">
        <a href="#" class="text-decoration-none" @click.prevent="props.violation.field.id && formStore.setFocusToField(props.violation.field.id)">
            <div class="d-flex w-100 justify-content-between">
                <h5 class="mb-1">{{ props.violation.field.title }}</h5>
                <small>{{ props.violation.field.id }}</small>
            </div>
            <small>{{ props.violation.message }}</small>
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
const formStore = useFormStore();
</script>