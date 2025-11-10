<template>
    <f-form :form="props.form">
        <front-page :front-page="frontPage" />
        <notice-page :notice-page="noticePage" />
    </f-form>
</template>

<script setup lang="ts">
import { FForm } from "@forms/core";
import { S438FormModel } from "../models/s438-form";
import { FrontPageModel } from "../models/front-page/front-page";
import { NoticePageModel } from "../models/notice-page/notice-page";

import FrontPage from "./front-page/front-page.vue";
import NoticePage from "./notice-page/notice-page.vue";

interface IS438FormProps {
    form: S438FormModel;
}

const props = defineProps<IS438FormProps>();
const frontPage = props.form.getFrontPageCollection().getFirstPage<FrontPageModel>();
const noticePage = props.form.getNoticePageCollection().getFirstPage<NoticePageModel>();
</script>