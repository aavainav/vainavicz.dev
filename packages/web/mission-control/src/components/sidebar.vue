<template>
    <div class="sidebar d-flex flex-column align-items-center bg-white shadow-sm py-3">
        <ul class="nav flex-column">
            <li class="nav-item">
                <router-link class="nav-link" data-bs-toggle="tooltip" data-bs-title="Dashboard" to="/">
                    <i class="bi bi-house-fill fs-4"></i>
                </router-link>
            </li>
            <li class="nav-item">
                <router-link class="nav-link" data-bs-toggle="tooltip" data-bs-title="Forms" to="/workbench/forms">
                    <i class="bi bi-wrench-adjustable-circle-fill fs-4"></i>
                </router-link>
            </li>
        </ul>
    </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
//import { Tooltip } from "bootstrap";

onMounted(() => {
    // TODO: This is causing the drop down component to not work.
    /* const tooltipTriggerList = Array.from(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.forEach((el) => {
        new Tooltip(el, { autoClose: true, placement: 'right' });
    }); */
});
</script>

<style scoped>
.sidebar {
    width: 70px; /* Fixed width */
    min-height: 100vh;
    position: fixed;
    left: 0;
    top: 0;
    z-index: 100;
}

.sidebar .nav-link:hover {
    color: #e94444;
}

.sidebar .nav-link {
    color: #383838;
}
</style>