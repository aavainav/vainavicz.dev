<template>
    <div v-if="getFormCardDetails.length > 0">
        <div id="forms-collection" class="container mt-4 ">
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
// @name FormCollection
import { FormType } from "@forms/core";
import { IFormCardDetails } from "../models/form-card-details";
import FormCard from "./form-card.vue";

// TODO: I would like to collect all the form configurations to display here
// For now, we will use hardcoded data
const getFormCardDetails: IFormCardDetails[] = [
    {
        title: "Demo Form",
        description: "Description for Demo Form",
        formType: FormType.Crash,
        version: "1.0",
        lastUpdated: new Date()
    },
    {
        title: "Michigan Citation",
        description: "The Michigan State Police Traffic Citation Form",
        formType: FormType.Citation,
        version: "1.0",
        lastUpdated: new Date()
    }
];
</script>

<style scoped>
</style>