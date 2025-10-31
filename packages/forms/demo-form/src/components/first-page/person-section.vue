<template>
    <f-section title="Person Section">
        <f-form-stack-panel direction="horizontal"> 
            <f-field-control class="w-100" :label="firstName.label" name="firstNameLabel" :label-for="firstName.id" :border-edges="['left', 'top']">
                <f-field-input :id="firstName.id" :name="firstName.name" v-model:value="firstName.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="lastName.label" name="lastNameLabel" :label-for="lastName.id" :border-edges="['left','top', 'right']">
                <f-field-input :id="lastName.id" :name="lastName.name" v-model:value="lastName.value" />
            </f-field-control>
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="dateOfBirth.label" name="dateOfBirthLabel" :label-for="dateOfBirth.id" :border-edges="['left', 'top']">
                <f-field-input :id="dateOfBirth.id" :name="dateOfBirth.name" v-model:value="dateOfBirth.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="age.label" name="ageLabel" :label-for="age.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="age.id" :name="age.name" v-model:value="age.value" />
            </f-field-control>      
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="address.label" name="addressLabel" :label-for="address.id" :border-edges="['left', 'top']">
                <f-field-input :id="address.id" :name="address.name" v-model:value="address.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="city.label" name="cityLabel" :label-for="city.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="city.id" :name="city.name" v-model:value="city.value" />
            </f-field-control>
        </f-form-stack-panel> 
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" :label="state.label" name="stateLabel" :label-for="state.id" :border-edges="['left', 'top']">
                <f-field-input :id="state.id" :name="state.name" v-model:value="state.value" />
            </f-field-control>
            <f-field-control class="w-100" :label="zipCode.label" name="zipCodeLabel" :label-for="zipCode.id" :border-edges="['left', 'top', 'right']">
                <f-field-input :id="zipCode.id" :name="zipCode.name" v-model:value="zipCode.value" />
            </f-field-control>
        </f-form-stack-panel> 
    </f-section>
</template> 

<script setup lang="ts">
import { FFieldControl, FFieldInput, FSection, FFormStackPanel } from "@forms/core";
import { PersonSectionModel } from "../../models/first-page/person-section";

interface IPersonSectionProps {
    personSection: PersonSectionModel;
}

const props = defineProps<IPersonSectionProps>();
const firstName = props.personSection.getFirstName();
const lastName = props.personSection.getLastName();
const dateOfBirth = props.personSection.getDateOfBirth();
const age = props.personSection.getAge();
const address = props.personSection.getAddress();
const city = props.personSection.getCity();
const state = props.personSection.getState();
const zipCode = props.personSection.getZipCode();
</script>