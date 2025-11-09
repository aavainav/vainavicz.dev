<template>
    <f-modal id="violation-lookup-modal" size="lg">
        <template #title>
            Violation Lookup
        </template>
        <template #default>
            <!-- Modal body content goes here -->
            <p>This is the violation lookup modal content.</p>
        </template>
        <template #actions>
            <button class="btn btn-secondary" @click="$emit('close')">Close</button>
            <button class="btn btn-primary">Lookup Violation</button>
        </template>
    </f-modal>
</template>

<script setup lang="ts">
import { FModal } from "@forms/core";

</script>