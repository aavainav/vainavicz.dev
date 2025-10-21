<template>
    <f-form :model="model">
        <f-page form-type="crash">
            <f-field-control class="mb-2" label-for="demo-input" label="Demo Input" :required="true" description="This is a demo description">
                <f-field-input placeholder="Enter text" id="demo-input" />
            </f-field-control>
            <f-border class="p-2 mb-2">
                <span class="mb-1 fst-italic">Demo Checkboxes</span>
                <f-form-stack-panel direction="horizontal">
                    <f-field-checkbox id="demo-checkbox" label="Demo Checkbox" label-position="right" />
                    <f-field-checkbox id="demo-checkbox2" class="ms-2" label="Demo Checkbox2" label-position="left" />
                    <f-field-checkbox id="demo-checkbox3" class="ms-2" label="Demo Checkbox3" label-position="top" />
                    <f-field-checkbox id="demo-checkbox4" class="ms-2" label="Demo Checkbox4" label-position="bottom" />
                </f-form-stack-panel>
            </f-border>
            <f-border class="p-2 mb-2">
                <span class="mb-1 fst-italic">Demo Radio</span>
                <f-form-stack-panel direction="horizontal">
                    <f-field-checkbox type="radio" id="demo-radio" label="Demo Radio" label-position="right" />
                    <f-field-checkbox type="radio" id="demo-radio2" class="ms-2" label="Demo Radio2" label-position="left" />
                    <f-field-checkbox type="radio" id="demo-radio3" class="ms-2" label="Demo Radio3" label-position="top" />
                    <f-field-checkbox type="radio" id="demo-radio4" class="ms-2" label="Demo Radio4" label-position="bottom" />
                </f-form-stack-panel>
            </f-border>
            <span class="mb-2 fst-italic">Demo Input2 and Demo Input3 in a horizontal stack panel</span>
            <f-form-stack-panel class="mb-2" direction="horizontal">
                <f-field-control label-for="demo-input2" label="Demo Input2">
                    <f-field-input label-for="demo-input2" placeholder="First Name" id="demo-input2" />
                </f-field-control>
                <f-field-control label-for="demo-input3" label="Demo Input3">
                    <f-field-input label-for="demo-input3" placeholder="Last Name" id="demo-input3" />
                </f-field-control>
            </f-form-stack-panel>
            <span class="mb-2 fst-italic">Demo Input4 and Demo Input5 in a vertical stack panel</span>
            <f-form-stack-panel class="mb-2" direction="vertical">
                <f-field-control label-for="demo-input4" label="Demo Input4">
                    <f-field-input label-for="demo-input4" placeholder="First Name" id="demo-input4" />
                </f-field-control>
                <f-field-control class="mt-2" label-for="demo-input5" label="Demo Input5">
                    <f-field-input label-for="demo-input5" placeholder="Last Name" id="demo-input5" />
                </f-field-control>
            </f-form-stack-panel>
            <f-field-control class="mb-2" label-for="demo-input" label="Demo Input">
                <f-field-dropdown-list label="Demo Dropdown List" :items="[
                    { key: 'item1', value: 'Item 1', description: 'This is item 1' },
                    { key: 'item2', value: 'Item 2', description: 'This is item 2' },
                    { key: 'item3', value: 'Item 3', description: 'This is item 3' },
                    { key: 'item4', value: 'Item 4', description: 'This is item 4' },
                    { key: 'item5', value: 'Item 5', description: 'This is item 5' }
                ]" />
            </f-field-control>
            <span class="mb-2 fst-italic">Demo borders</span>
            <f-form-stack-panel class="mb-2" direction="horizontal">
                <f-field-control label-for="demo-input7" label="Demo Input7" :border-edges="['top','bottom']" border="visible">
                    <f-field-input placeholder="Enter text" id="demo-input7" />
                </f-field-control>
                <f-field-control label-for="demo-input8" label="Demo Input8" :border-edges="['top','bottom']" border="visible">
                    <f-field-input placeholder="Enter text" id="demo-input8" />
                </f-field-control>
            </f-form-stack-panel>
            <span class="mb-2 fst-italic">Dropzone</span>
            <f-field-dropzone />
            <span class="mb-2 fst-italic">Demo with tooltips</span>
            <f-form-stack-panel class="mb-2" direction="vertical">
                <f-tooltip title="This is a top tooltip" placement="top">
                    <f-field-control class="mb-2" label-for="demo-input9" label="Demo Input9">
                        <f-field-input label-for="demo-input9" placeholder="First Name" id="demo-input9" />
                    </f-field-control>
                </f-tooltip>
                <f-tooltip title="This is a right tooltip" placement="right">
                    <f-field-control class="mb-2" label-for="demo-input10" label="Demo Input10">
                        <f-field-input label-for="demo-input10" placeholder="Last Name" id="demo-input10" />
                    </f-field-control>
                </f-tooltip>
                <f-tooltip title="This is a top tooltip" placement="bottom">
                    <f-field-control class="mb-2" label-for="demo-input11" label="Demo Input11">
                        <f-field-input label-for="demo-input11" placeholder="First Name" id="demo-input11" />
                    </f-field-control>
                </f-tooltip>
                <f-tooltip title="This is a right tooltip" placement="left">
                    <f-field-control class="mb-2" label-for="demo-input12" label="Demo Input12">
                        <f-field-input label-for="demo-input12" placeholder="Last Name" id="demo-input12" />
                    </f-field-control>
                </f-tooltip>
            </f-form-stack-panel>
        </f-page>
    </f-form>
</template>

<script setup lang="ts">
import { 
    FBorder,  
    FFieldCheckbox,
    FFieldDropdownList,
    FFieldDropzone,
    FFieldControl, 
    FForm,
    FFieldInput,
    FFormStackPanel,
    FPage,
    FTooltip
} from "@forms/core";

interface IComponentDemoProps {
    model: any;
}

defineProps<IComponentDemoProps>();

</script> 