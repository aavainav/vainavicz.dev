<template>
    <f-form :form="form">
        <f-page :page="page" :form-manager="props.formManager">
            <f-border class="p-2 mb-2">
                <span class="mb-1 fw-bold fst-italic">Input</span>
                <f-field-control class="mb-2" label-for="demo-input" label="Demo Input" :required="true" description="This is a demo description">
                    <f-field-input placeholder="Enter text" id="demo-input" v-model:value="inputField.value" />
                </f-field-control>
                <span>value: {{ inputField.value }}</span>
            </f-border>
            <span class="mb-1 fw-bold fst-italic">Checkboxes</span>
            <f-border class="p-2 mb-2">
                <f-form-stack-panel direction="horizontal">
                    <f-field-checkbox id="demo-checkbox" label="Demo Checkbox" label-position="right" v-model="inputField2.value" />
                    <f-field-checkbox id="demo-checkbox2" class="ms-2" label="Demo Checkbox2" label-position="left" v-model="inputField3.value" />
                    <f-field-checkbox id="demo-checkbox3" class="ms-2" label="Demo Checkbox3" label-position="top" v-model="inputField4.value" />
                    <f-field-checkbox id="demo-checkbox4" class="ms-2" label="Demo Checkbox4" label-position="bottom" v-model="inputField5.value" />
                </f-form-stack-panel>
            </f-border>
            <f-form-stack-panel direction="horizontal">
                <span class="me-2">checkbox: {{ inputField2.value }}</span>
                <span class="me-2">checkbox2: {{ inputField3.value }}</span>
                <span class="me-2">checkbox3: {{ inputField4.value }}</span>
                <span class="me-2">checkbox4: {{ inputField5.value }}</span>
            </f-form-stack-panel>
            <span class="mb-1 fw-bold fst-italic">Radio</span>
            <f-border class="p-2 mb-2">
                <f-form-stack-panel direction="horizontal">
                    <f-field-checkbox type="radio" id="demo-radio" label="Demo Radio" label-position="right" />
                    <f-field-checkbox type="radio" id="demo-radio2" class="ms-2" label="Demo Radio2" label-position="left" />
                    <f-field-checkbox type="radio" id="demo-radio3" class="ms-2" label="Demo Radio3" label-position="top" />
                    <f-field-checkbox type="radio" id="demo-radio4" class="ms-2" label="Demo Radio4" label-position="bottom" />
                </f-form-stack-panel>
            </f-border>
            <span class="mb-2 fw-bold fst-italic">Horizontal stack panel</span>
            <f-form-stack-panel class="mb-2" direction="horizontal">
                <f-field-control label-for="demo-input2" label="Demo Input2">
                    <f-field-input label-for="demo-input2" placeholder="First Name" id="demo-input2" />
                </f-field-control>
                <f-field-control label-for="demo-input3" label="Demo Input3">
                    <f-field-input label-for="demo-input3" placeholder="Last Name" id="demo-input3" />
                </f-field-control>
            </f-form-stack-panel>
            <span class="mb-2 fw-bold fst-italic">Vertical stack panel</span>
            <f-form-stack-panel class="mb-2" direction="vertical">
                <f-field-control label-for="demo-input4" label="Demo Input4">
                    <f-field-input label-for="demo-input4" placeholder="First Name" id="demo-input4" />
                </f-field-control>
                <f-field-control class="mt-2" label-for="demo-input5" label="Demo Input5">
                    <f-field-input label-for="demo-input5" placeholder="Last Name" id="demo-input5" />
                </f-field-control>
            </f-form-stack-panel>
            <span class="mb-1 fw-bold fst-italic">Dropdown</span>
            <f-field-control class="mb-2" label-for="demo-input" label="Demo Input">
                <f-field-dropdown-list label="Demo Dropdown List" :items="[
                    { key: 'item1', value: 'Item 1', description: 'This is item 1' },
                    { key: 'item2', value: 'Item 2', description: 'This is item 2' },
                    { key: 'item3', value: 'Item 3', description: 'This is item 3' },
                    { key: 'item4', value: 'Item 4', description: 'This is item 4' },
                    { key: 'item5', value: 'Item 5', description: 'This is item 5' }
                ]" />
            </f-field-control>
            <span class="mb-2 fw-bold fst-italic">Borders</span>
            <f-form-stack-panel class="mb-2" direction="horizontal">
                <f-field-control label-for="demo-input7" label="Demo Input7" :border-edges="['top','bottom']" border="visible">
                    <f-field-input placeholder="Enter text" id="demo-input7" />
                </f-field-control>
                <f-field-control label-for="demo-input8" label="Demo Input8" :border-edges="['top','bottom']" border="visible">
                    <f-field-input placeholder="Enter text" id="demo-input8" />
                </f-field-control>
            </f-form-stack-panel>
            <span class="mb-2 fw-bold fst-italic">Dropzone & Tooltips</span>
            <f-dropzone :dropzone="page.getDropzone('component-person-dropzone')" type="person">
                <f-form-stack-panel class="mb-2" direction="vertical">
                    <f-tooltip title="This is a right tooltip" placement="right">
                        <f-field-control label-for="demo-input10" label="Demo Input10">
                            <f-field-input label-for="demo-input10" id="demo-input10" :value="inputField10.value" v-model="inputField10.value" />
                        </f-field-control>
                    </f-tooltip>
                    <f-tooltip title="This is a top tooltip" placement="top">
                        <f-field-control label-for="demo-input9" label="Demo Input9">
                            <f-field-input label-for="demo-input9" id="demo-input9" />
                        </f-field-control>
                    </f-tooltip>
                    <f-tooltip title="This is a bottom tooltip" placement="bottom">
                        <f-field-control label-for="demo-input11" label="Demo Input11">
                            <f-field-input label-for="demo-input11" id="demo-input11" :value="inputField11.value" v-model="inputField11.value" />
                        </f-field-control>
                    </f-tooltip>
                    <f-tooltip title="This is a left tooltip" placement="left">
                        <f-field-control label-for="demo-input12" label="Demo Input12">
                            <f-field-input label-for="demo-input12" id="demo-input12" :value="inputField12.value" v-model="inputField12.value" />
                        </f-field-control>
                    </f-tooltip>
                </f-form-stack-panel>
            </f-dropzone>
            <!-- <f-vehicle-dropzone :dropzone="vehicleDropzone" /> -->
            <span class="mb-1 fw-bold fst-italic">Buttons</span> 
            <f-form-stack-panel class="mb-2" direction="horizontal">
                <f-button variant="primary">Primary Button</f-button>
                <f-button variant="secondary" class="ms-2">Secondary Button</f-button>
                <f-button variant="success" class="ms-2">Success Button</f-button>
                <f-button variant="danger" class="ms-2">Danger Button</f-button>
            </f-form-stack-panel>
            <f-form-stack-panel class="mb-2" direction="horizontal">
                <f-button variant="warning" class="ms-2">Warning Button</f-button>
                <f-button variant="info" class="ms-2">Info Button</f-button>
                <f-button variant="light" class="ms-2">Light Button</f-button>
                <f-button variant="dark" class="ms-2">Dark Button</f-button>
            </f-form-stack-panel>
            <span class="mb-1 fw-bold fst-italic">List group & Items</span>
            <f-list-group class="mb-2" flush>
                <f-list-group-item>List Group Item 1</f-list-group-item>
                <f-list-group-item>List Group Item 2</f-list-group-item>
                <f-list-group-item>List Group Item 3</f-list-group-item>
            </f-list-group>
        </f-page>
    </f-form>
</template>

<script setup lang="ts">
import {
    FBorder,
    FButton,
    FDropzone,
    FFieldCheckbox,
    FFieldDropdownList,
    FFieldControl, 
    FForm,
    FFieldInput,
    FFormStackPanel,
    FListGroup,
    FListGroupItem,
    FPage,
    FTooltip,
    FormManager
} from "@forms/core";
import { ComponentDemoModel } from "../models/component-demo-model";
import { ComponentDemoPage } from "../models/component-demo-page";

interface IComponentDemoProps {
    formManager: FormManager<ComponentDemoModel>;
}

const props = defineProps<IComponentDemoProps>();
const form = props.formManager.form;
const page = form.getPage1Collection().getFirstPage<ComponentDemoPage>();
const section = page.getSection1();
const inputField = section.getInputField1();
const inputField2 = section.getInputField2();
const inputField3 = section.getInputField3();
const inputField4 = section.getInputField4();
const inputField5 = section.getInputField5();

const inputField10 = section.getInputField10();
const inputField11 = section.getInputField11();
const inputField12 = section.getInputField12();
</script>