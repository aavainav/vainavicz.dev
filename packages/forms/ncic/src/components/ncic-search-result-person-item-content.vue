<template>
    <div class="ncic-search-result-person-item-content">
        <p>Person ID: {{ props.personData.id }}</p>
        <p>First Name: {{ props.personData.firstName }}</p>
        <p>Last Name: {{ props.personData.lastName }}</p>
        <p>Date of Birth: {{ props.personData.dateOfBirth }}</p>
    </div>
</template>

<script setup lang="ts">
import { IPersonData } from '../models/data/person-data';

// @name NcicSearchResultPersonItemContent
interface INcicSearchResultPersonItemContentProps {
    personData: IPersonData;
}

const props = defineProps<INcicSearchResultPersonItemContentProps>();
</script>