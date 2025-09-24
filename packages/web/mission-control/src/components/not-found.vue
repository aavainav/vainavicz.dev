<template>
    <div id="not-found" class="text-center">
        <i class="bi bi-moon-stars"></i>
        <h1>404 - Not Found</h1>
        <p>The page you are looking for does not exist.</p>
        <RouterLink to="/">Go back to home</RouterLink>
    </div>
</template>

<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<style scoped>
#not-found {
    min-height: 100vh;
}

#not-found i {
    color: #383838;
    font-size: 5rem;
}

#not-found a {
    color: #383838;
    font-style: italic;
}

#not-found a:hover {
    color: #e94444;
}
</style>