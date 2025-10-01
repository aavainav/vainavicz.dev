<template>
    <div class="ncic-search-result-person-item-header">
        <span>{{ props.personData.firstName }}</span>
        <span> {{ props.personData.lastName }}</span>
    </div>
</template>

<script setup lang="ts">
import { IPersonData } from '../models/data/person-data';

// @name NcicSearchResultPersonItemHeader
interface INcicSearchResultPersonItemHeaderProps {
    personData: IPersonData;
}

const props = defineProps<INcicSearchResultPersonItemHeaderProps>();
</script>