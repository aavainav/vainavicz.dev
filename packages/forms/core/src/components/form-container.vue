<template>
    <div id="form-container" class="container-fluid min-vh-100">
        <div class="d-flex flex-column align-items-center">
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
#form-container {
    padding-top: 2em;
}
</style>