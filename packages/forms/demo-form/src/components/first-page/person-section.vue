<template>
    <f-section title="Person Section">
        <f-form-stack-panel direction="horizontal"> 
            <f-field-control class="w-100" label="First Name" name="firstNameLabel" label-for="firstName" :border-edges="['left', 'top', 'right']">
                <f-field-input id="firstName" name="firstName" v-model:value="props.model.getFirstName().value" />
            </f-field-control>
            <f-field-control class="w-100" label="Last Name" name="lastNameLabel" label-for="lastName" :border-edges="['top', 'right']">
                <f-field-input id="lastName" name="lastName" v-model:value="props.model.getLastName().value" />
            </f-field-control>
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" label="Date of Birth" name="dateOfBirthLabel" label-for="dateOfBirth" :border-edges="['top', 'right']">
                <f-field-input id="dateOfBirth" name="dateOfBirth" v-model:value="props.model.getDateOfBirth().value" />
            </f-field-control>
            <f-field-control class="w-100" label="Address" name="ageLabel" label-for="age" :border-edges="['top', 'right']">
                <f-field-input id="age" name="age" v-model:value="props.model.getAge().value" />
            </f-field-control>      
        </f-form-stack-panel>
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" label="Address" name="addressLabel" label-for="address" :border-edges="['top', 'right']">
                <f-field-input id="address" name="address" v-model:value="props.model.getAddress().value" />
            </f-field-control>
            <f-field-control class="w-100" label="City" name="cityLabel" label-for="city" :border-edges="['top', 'right']">
                <f-field-input id="city" name="city" v-model:value="props.model.getCity().value" />
            </f-field-control>
        </f-form-stack-panel> 
        <f-form-stack-panel direction="horizontal">
            <f-field-control class="w-100" label="State" name="stateLabel" label-for="state" :border-edges="['top', 'right']">
                <f-field-input id="state" name="state" v-model:value="props.model.getState().value" />
            </f-field-control>
            <f-field-control class="w-100" label="Zip Code" name="zipCodeLabel" label-for="zipCode" :border-edges="['top', 'right']">
                <f-field-input id="zipCode" name="zipCode" v-model:value="props.model.getZipCode().value" />
            </f-field-control>
        </f-form-stack-panel> 
    </f-section>
</template>

<script setup lang="ts">
import { FFieldControl, FFieldInput, FSection, FFormStackPanel } from "@forms/core";
import { PersonSectionModel } from "../../models/first-page/person-section";

interface IPersonSectionProps {
    model: PersonSectionModel;
}

const props = defineProps<IPersonSectionProps>();
</script>