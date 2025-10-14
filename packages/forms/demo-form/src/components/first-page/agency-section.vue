<template>
    <f-section title="Agency Information">
        <p>This section contains agency information.</p>
        <f-field-control label="Agency Name" name="agencyName" required>
            <f-field-input name="agencyName" placeholder="Enter agency name" />
        </f-field-control>
        <f-field-control label="Agency Code" name="agencyCode" required>
            <f-field-input name="agencyCode" placeholder="Enter agency code" />
        </f-field-control>
    </f-section>
</template>

<script setup lang="ts">
// @name AgencySection
// @description The agency section of the demo form.
import { FFieldControl, FFieldInput, FSection } from "@forms/core";
</script>