<template>
    <div class="page container-fluid bg-white shadow-sm p-3 mb-5">
        <slot />
    </div>
</template>

<script setup lang="ts">
interface IPageProps {
    pageId: string | undefined;
}

defineProps<IPageProps>();
</script>