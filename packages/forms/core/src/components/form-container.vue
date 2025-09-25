<template>
    <div id="form-container" class="container-fluid min-vh-100" :class="props.customClasses">
        <div class="d-flex flex-column align-items-center">
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
// @name FormContainer

interface IFormContainerProps {
    customClasses?: Array<string>;
}

const props = defineProps<IFormContainerProps>();
</script>

<style scoped>
#form-container {
    padding-top: 2em;
}
</style>