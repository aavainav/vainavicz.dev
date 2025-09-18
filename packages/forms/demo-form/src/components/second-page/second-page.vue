<template>
    <Page :pageId="secondPageModel?.id">
        <h1>Second Page</h1>
        <HeaderSection :sectionModel="props.secondPageModel?.sections.find(section => section.name === 'headerSection')" />
    </Page>
</template>

<script setup lang="ts">
import { SecondPageModel } from "../../models/second-page/second-page";
import { Page } from "@forms/core";

import HeaderSection from "./header-section.vue";

interface ISecondPageProps {
    secondPageModel: SecondPageModel | undefined;
}

const props = defineProps<ISecondPageProps>();
</script>