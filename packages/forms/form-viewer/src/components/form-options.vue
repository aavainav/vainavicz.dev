<template>
    <div class="position-fixed bottom-0 end-0 m-4 dropup">
        <button
            class="btn bg-white shadow rounded-circle"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false">
            <i class="bi bi-plus"></i>
        </button>
        <!-- TODO: Make options dynamic -->
        <!-- TODO: This dropdown seems to not work with the tooltip functionality added. -->
        <ul class="dropdown-menu">
            <li>
                <a class="dropdown-item" data-bs-target="#formDataDetails" data-bs-toggle="offcanvas" href="#formDataDetails" role="button" aria-controls="formDataDetails">
                    View Form JSON
                </a>
            </li>
            <li>
                <a class="dropdown-item" role="button" @click="formStore.validate()">Validate</a>
            </li>
            <li v-for="(action, index) in formOptionActions" :key="index">
                <a class="dropdown-item" role="button" @click="action.formAction && action.formAction(formModel)">{{ action.label }}</a>
            </li>
        </ul> 
    </div>
</template>

<script setup lang="ts">
// @name FormOptions
import { useFormStore } from "@forms/core";
import { useFormViewerStore } from "../stores/form-viewer";

const formStore = useFormStore();
const formViewerStore = useFormViewerStore();
// TODO: Pass in the form model via props? Or get it from the form store?
const formModel = formViewerStore.getFormConfiguration.formComponent.props.formModel;
const formOptionActions = formViewerStore.getFormConfiguration.actions || [];
</script>

