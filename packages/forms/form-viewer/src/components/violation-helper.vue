<template>
    <div class="offcanvas offcanvas-end" tabindex="-1" id="offcanvasRight" aria-labelledby="offcanvasRightLabel">
        <div class="offcanvas-header">
            <h5 class="offcanvas-title" id="offcanvasRightLabel">Offcanvas right</h5>
            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="offcanvas-body">
            <ul>
                <li v-for="(violation, index) in formStore.getRulesManager?.getViolations()" :key="index">
                    {{ violation.message }}
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup lang="ts">
// @name ViolationHelper
import { useFormStore } from "@forms/core";

const formStore = useFormStore();
</script>