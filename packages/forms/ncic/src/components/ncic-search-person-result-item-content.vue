<template>
    <div class="accordion-body">
        <div class="container-fluid">
            <div class="row mb-2">
                <div class="col-4 font-weight-bold">First Name:</div>
                <div class="col-8">{{ props.data.firstName }}</div>
            </div>
            <div class="row mb-2">
                <div class="col-4 font-weight-bold">Last Name:</div>
                <div class="col-8">{{ props.data.lastName }}</div>
            </div>
            <div class="row mb-2" v-if="props.data.middleName">
                <div class="col-4 font-weight-bold">Middle Name:</div>
                <div class="col-8">{{ props.data.middleName }}</div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { IImportablePerson } from '@forms/core';

interface INcicSearchPersonResultItemContentProps {
    data: IImportablePerson;
}

const props = defineProps<INcicSearchPersonResultItemContentProps>();
</script>