<template>
    <div class="page row bg-white shadow-sm border p-4 mb-3" :class="props.formType === FormType.Citation ? 'citation' : 'crash'">
        <div class="d-flex justify-content-end" :class="{'d-none': props.page?.isDefault}">
            <button type="button" class="btn-close" aria-label="Close" @click="props.page?.id && formStore.removePage(props.page?.id)"></button>
        </div>
        <slot />
    </div>
</template>

<script setup lang="ts">
import { FormType } from '../models/form';
import { IPage } from '../models/page';

import { useFormStore } from '../stores/form';

interface IPageProps {
    page: IPage | undefined;
    formType: FormType
}

const props = defineProps<IPageProps>();
const formStore = useFormStore();
</script>

<style scoped>
.citation {
    width: 550px;
}
.crash {
    width: 900px;
}
</style>