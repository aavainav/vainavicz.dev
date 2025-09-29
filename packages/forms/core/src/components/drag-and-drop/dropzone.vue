<template>
    <div class="dropzone" @dragover.prevent @drop="props.onDrop">
        <slot></slot>
    </div>
</template>

<script setup lang="ts">
// @name Dropzone
interface IDropzoneProps {
    onDrop: (event: DragEvent) => void;
}

const props = defineProps<IDropzoneProps>();
</script>