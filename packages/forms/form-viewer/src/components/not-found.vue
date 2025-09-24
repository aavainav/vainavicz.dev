<template>
    <div id="not-found" class="d-flex flex-column justify-content-center align-items-center">
        <i class="bi bi-rocket-takeoff-fill"></i>
        <p class="mb-0">Sorry, no form found with that name.</p>
        <RouterLink to="/">Go back to home</RouterLink>
    </div>
</template>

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
