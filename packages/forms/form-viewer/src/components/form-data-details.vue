<template>
    <div class="offcanvas offcanvas-start" tabindex="-1" id="offcanvasExample" aria-labelledby="offcanvasExampleLabel">
        <div class="offcanvas-header">
            <h5 class="offcanvas-title" id="offcanvasExampleLabel">View Form JSON</h5>
            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="offcanvas-body">
            <div>
                <pre>{{ json }}</pre>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import { FormModel } from "@forms/core";

interface IFormDataDetailProps {
    formModel: FormModel | undefined;   
}

const props = defineProps<IFormDataDetailProps>();
const json = computed(() => JSON.stringify(props.formModel, null, 2));
</script>