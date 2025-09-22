<template>
    <div class="card text-center shadow-sm border-0" style="width: 18rem;">     
        <div class="card-body">
            <h1 class="mt-1"><i class="bi bi-c-square-fill"></i></h1>
            <h5 class="card-title">{{ formCardDetails.title }}</h5>
            <p class="card-subtitle fst-italic">{{ formCardDetails.description }}</p>
            <div class="mb-2">
                <small class="text-muted">{{ formCardDetails.formType.toUpperCase() }}</small>
                <small class="text-muted"> | </small>
                <small class="text-muted">{{ formCardDetails.version }}</small>
                <small class="text-muted"> | </small>
                <small class="text-muted">{{ formatDate(formCardDetails.lastUpdated) }}</small>
            </div>
            <router-link :to="getRouteUrl(formCardDetails.title)" class="btn btn-primary">Create</router-link>
        </div>
    </div>
</template>

<script setup lang="ts">
import { IFormCardDetails } from "../models/form-card-details";
//import { useRoute } from "vue-router";

//const route = useRoute();

interface IFormCardProps {
    formCardDetails: IFormCardDetails;
}

defineProps<IFormCardProps>()

// TODO: route.path was empty in a production build. Find a better way to get the base path.
function getRouteUrl(title: string): string {
    const formattedTitle = title.toLowerCase().replace(/\s+/g, "-");
    return `forms/${formattedTitle}`;
}

function formatDate(date: Date) {
    return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}
</script>

<style scoped>
.card.btn {
    background-color: #e94444;
    border: none;
}
</style>