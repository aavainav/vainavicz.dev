<template>
    <div v-if="getFormCardDetails.length > 0">
        <div class="container">
            <div class="row">
                <form-card 
                    v-for="(formCardDetail, index) in getFormCardDetails" 
                    class="col-12 col-sm-6 col-md-4 mb-3 me-3"
                    :key="index" 
                    :formCardDetails="formCardDetail" />
            </div>
        </div>
    </div>
    <div v-else>
        <p>No forms available</p>
    </div>
</template>

<script setup lang="ts">
import { IFormCardDetails } from "../models/form-card-details";
import FormCard from "./form-card.vue";

// TODO: I would like to collect all the form configurations to display here
// For now, we will use hardcoded data
const getFormCardDetails: IFormCardDetails[] = [
    {
        title: "Demo Form",
        description: "Description for Demo Form",
        version: "1.0"
    },
    {
        title: "Michigan Citation",
        description: "The Michigan State Police Traffic Citation Form",
        version: "1.0"
    }
];
</script>