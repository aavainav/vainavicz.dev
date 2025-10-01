<template>
    <div class="dropzone" @dragover.prevent @drop="props.onDrop">
        <slot />
    </div>
</template>

<script setup lang="ts">
// @name Dropzone
interface IDropzoneProps {
    onDrop: (event: DragEvent) => void;
}

const props = defineProps<IDropzoneProps>();
</script>

<style scoped>
.dropzone {
    border: 2px dashed #888;
    padding: 2rem;
    text-align: center;
    background: #f8f9fa;
}
</style>