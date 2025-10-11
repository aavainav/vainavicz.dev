<template>
    <div class="sidebar d-flex flex-column align-items-center bg-white shadow-sm border-end py-3">
        <ul class="nav flex-column">
            <li class="nav-item">
                <router-link class="nav-link" data-bs-toggle="tooltip" data-bs-title="Dashboard" to="/">
                    <i class="bi bi-house-fill fs-4"></i>
                </router-link>
            </li>
            <li class="nav-item">
                <router-link class="nav-link" data-bs-toggle="tooltip" data-bs-title="Component Demo" to="/demo">
                    <i class="bi bi-wrench-adjustable-circle-fill fs-4"></i>
                </router-link>
            </li>
            <li class="nav-item">
                <router-link class="nav-link" data-bs-toggle="tooltip" data-bs-title="Forms" to="/catalog">
                    <i class="bi bi-file-text fs-4"></i>
                </router-link>
            </li>
        </ul>
    </div>
</template>

<script setup lang="ts"></script>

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