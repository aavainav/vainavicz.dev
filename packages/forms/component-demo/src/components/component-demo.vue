<template>
    <div id="component-demo" class="container-fluid">
        <f-field-control label-for="demo-input" label="Demo Input" :required="true" description="This is a demo description">
            <f-field-input placeholder="Enter text" id="demo-input" />
        </f-field-control>
        <f-border>
            <label>Demo Checkboxes</label>
            <f-form-stack-panel direction="horizontal">
                <f-field-checkbox id="demo-checkbox" label="Demo Checkbox" />
                <f-field-checkbox id="demo-checkbox2" label="Demo Checkbox2" />
                <f-field-checkbox id="demo-checkbox3" label="Demo Checkbox3" />
            </f-form-stack-panel>
        </f-border>
        <label for="demo-input2">Demo Input2 and Demo Input3 in a horizontal stack panel</label>
        <f-form-stack-panel direction="horizontal">
            <f-field-control label-for="demo-input2" label="Demo Input2">
                <f-field-input label-for="demo-input2" placeholder="First Name" id="demo-input2" />
            </f-field-control>
            <f-field-control label-for="demo-input3" label="Demo Input3">
                <f-field-input label-for="demo-input3" placeholder="Last Name" id="demo-input3" />
            </f-field-control>
        </f-form-stack-panel>
        <label for="demo-input4">Demo Input4 and Demo Input5 in a vertical stack panel</label>
        <f-form-stack-panel direction="vertical">
            <f-field-control label-for="demo-input4" label="Demo Input4">
                <f-field-input label-for="demo-input4" placeholder="First Name" id="demo-input4" />
            </f-field-control>
            <f-field-control label-for="demo-input5" label="Demo Input5">
                <f-field-input label-for="demo-input5" placeholder="Last Name" id="demo-input5" />
            </f-field-control>
        </f-form-stack-panel>
        <f-field-control label-for="demo-input-wizard" label="Demo Input Wizard">
            <f-field-input placeholder="Enter text" id="demo-input-wizard" />
        </f-field-control>
        <f-field-control label-for="demo-input-form" label="Demo Input Form">
            <f-field-input placeholder="Enter text" id="demo-input-form" />
        </f-field-control>
        <f-form-stack-panel direction="horizontal">
            <f-field-control label-for="demo-input7" label="Demo Input7" :border-edges="['top','bottom']" border="visible">
                <f-field-input placeholder="Enter text" id="demo-input7" />
            </f-field-control>
            <f-field-control label-for="demo-input8" label="Demo Input8" :border-edges="['top','bottom']" border="visible">
                <f-field-input placeholder="Enter text" id="demo-input8" />
            </f-field-control>
        </f-form-stack-panel>
        <f-field-dropzone />
    </div>
</template>

<script setup lang="ts">
import { FBorder, FFieldDropzone, FFieldCheckbox, FFieldControl, FFieldInput, FFormStackPanel } from "@forms/core";

interface IComponentDemoProps {
    model: any;
}

defineProps<IComponentDemoProps>();

</script> 