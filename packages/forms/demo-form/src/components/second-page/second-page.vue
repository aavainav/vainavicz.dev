<template>
    <Page :pageId="secondPageModel?.id" :formType="FormType.crash">
        <h1>Second Page</h1>
        <HeaderSection :sectionModel="props.secondPageModel?.sections.find(section => section.name === 'headerSection')" />
    </Page>
</template>

<script setup lang="ts">
import { FormType } from "@forms/core";
import { Page } from "@forms/core";
import { SecondPageModel } from "../../models/second-page/second-page";

import HeaderSection from "./header-section.vue";

interface ISecondPageProps {
    secondPageModel: SecondPageModel | undefined;
}

const props = defineProps<ISecondPageProps>();
</script>