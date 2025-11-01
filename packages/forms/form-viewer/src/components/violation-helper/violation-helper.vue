<template>
    <ul class="list-group list-group-flush">
        <violation-details
            v-if="violations && violations.length > 0" 
            v-for="(violation, index) in violations" 
            :key="index"
            :violation="violation" />
        <small v-else class="fst-italic align-self-center">All set. <i class="bi bi-hand-thumbs-up"></i></small>
    </ul>
</template>

<script setup lang="ts">
import { FormModel } from "@forms/core";
import ViolationDetails from "./violation-details.vue";

interface IViolationHelperProps {
    form: FormModel;
}

const props = defineProps<IViolationHelperProps>();

const rulesManager = props.form.getRulesManager();
const violations = rulesManager.getViolationCollection().getViolations();
</script>