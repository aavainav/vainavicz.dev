<template>
    <div class="offcanvas offcanvas-start" tabindex="-1" id="formDataDetails" aria-labelledby="formDataDetailsLabel">
        <div class="offcanvas-header">
            <h5 class="offcanvas-title" id="formDataDetailsLabel">View Form JSON</h5>
            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="offcanvas-body">
            <div>
                <pre>{{ formStore.getJson }}</pre>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { useFormStore } from "@forms/core";

const formStore = useFormStore();
</script>