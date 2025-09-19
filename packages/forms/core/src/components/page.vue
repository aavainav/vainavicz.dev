<template>
    <div class="page bg-white shadow-sm p-3 mb-5" :class="props.formType === FormType.citation ? 'container' : 'container-fluid'">
        <slot />
    </div>
</template>

<script setup lang="ts">
import { FormType } from '../models/form';

interface IPageProps {
    pageId: string | undefined;
    formType: FormType
}

const props = defineProps<IPageProps>();
</script>

<style scoped>
</style>