<template> 
    <f-field-control label-for="demo-input" label="Demo Input" description="This is a demo input field.">
        <f-field-input border="visible" placeholder="Enter text" id="demo-input" />
    </f-field-control>
    <f-field-checkbox id="demo-checkbox" label="Demo Checkbox" />
    <label for="demo-input2">Demo Input2 and Demo Input3 in a horizontal stack panel</label>
    <f-form-stack-panel direction="horizontal">
        <f-field-input label-for="demo-input2" label="Demo Input2" border="visible" placeholder="First Name" id="demo-input2" />
        <f-field-input label-for="demo-input3" label="Demo Input3" border="visible" placeholder="Last Name" id="demo-input3" />
    </f-form-stack-panel>
    <label for="demo-input4">Demo Input4 and Demo Input5 in a vertical stack panel</label>
    <f-form-stack-panel direction="vertical">
        <f-field-input label-for="demo-input4" label="Demo Input4" border="visible" placeholder="First Name" id="demo-input4" />
        <f-field-input label-for="demo-input5" label="Demo Input5" border="visible" placeholder="Last Name" id="demo-input5" />
    </f-form-stack-panel>
    <f-field-control label-for="demo-input" label="Demo Input" description="This is a demo wizard input field.">
        <f-field-input border="visible" placeholder="Enter text" id="demo-input" />
    </f-field-control>
    <f-field-control label-for="demo-input" label="Demo Input" description="This is a demo form based input field.">
        <f-field-input border="visible" placeholder="Enter text" id="demo-input" />
    </f-field-control>
</template>

<script setup lang="ts">
import { FFieldCheckbox, FFieldControl, FFieldInput, FFormStackPanel } from "@forms/core";
</script> 