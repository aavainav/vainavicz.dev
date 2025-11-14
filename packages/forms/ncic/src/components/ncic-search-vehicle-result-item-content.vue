<template>
    <div class="accordion-body">
        <div class="container-fluid">
            <div class="row mb-2">
                <div class="col-4 font-weight-bold">Make:</div>
                <div class="col-8">{{ props.data.make }}</div>
            </div>
            <div class="row mb-2">
                <div class="col-4 font-weight-bold">Model:</div>
                <div class="col-8">{{ props.data.model }}</div>
            </div>
            <div class="row mb-2" v-if="props.data.year">
                <div class="col-4 font-weight-bold">Year:</div>
                <div class="col-8">{{ props.data.year }}</div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { IImportableVehicle } from '@forms/core';

interface INcicSearchVehicleResultItemContentProps {
    data: IImportableVehicle;
}

const props = defineProps<INcicSearchVehicleResultItemContentProps>();
</script>