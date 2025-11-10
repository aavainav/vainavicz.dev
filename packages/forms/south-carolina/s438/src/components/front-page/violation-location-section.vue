<template>
    <f-section>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="location.label" name="locationLabel" :label-for="location.id" :border-edges="['left', 'top']">
                <f-field-input :id="location.id" :name="location.name" v-model:value="location.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="county.label" name="countyLabel" :label-for="county.id" :border-edges="['left', 'top']">
                <f-field-input :id="county.id" :name="county.name" v-model:value="county.value" />
            </f-field-control>
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="latitude.label" name="latitudeLabel" :label-for="latitude.id" :border-edges="['left', 'top']">
                <f-field-input :id="latitude.id" :name="latitude.name" v-model:value="latitude.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="longitude.label" name="longitudeLabel" :label-for="longitude.id" :border-edges="['left', 'top']">
                <f-field-input :id="longitude.id" :name="longitude.name" v-model:value="longitude.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="city.label" name="cityLabel" :label-for="city.id" :border-edges="['left', 'top']">
                <f-field-input :id="city.id" :name="city.name" v-model:value="city.value" />
            </f-field-control>
        </f-form-stack-panel>
    </f-section>
</template> 

<script setup lang="ts">
import {
    FFieldControl,
    FFieldInput,
    FFormStackPanel,
    FSection } from "@forms/core";
import { ViolationLocationSectionModel } from "../../models/front-page/violation-location-section";

interface IViolationLocationSectionProps {
    section: ViolationLocationSectionModel;
}

const props = defineProps<IViolationLocationSectionProps>();
const location = props.section.getLocation();
const county = props.section.getCounty();
const latitude = props.section.getLatitude();
const longitude = props.section.getLongitude();
const city = props.section.getCity();
</script>