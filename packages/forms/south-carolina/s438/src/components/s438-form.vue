<template>
    <f-form :form="form">
        <front-page :front-page="frontPage" :form-manager="props.formManager" />
        <notice-page :notice-page="noticePage" :form-manager="props.formManager" />
    </f-form>
</template>

<script setup lang="ts">
import { FForm, FormManager } from "@forms/core";
import { S438FormModel } from "../models/s438-form";
import { FrontPageModel } from "../models/front-page/front-page";
import { NoticePageModel } from "../models/notice-page/notice-page";

import FrontPage from "./front-page/front-page.vue";
import NoticePage from "./notice-page/notice-page.vue";

interface IS438FormProps {
    formManager: FormManager<S438FormModel>;
}

const props = defineProps<IS438FormProps>();
const form = props.formManager.form;
const frontPage = form.getFrontPageCollection().getFirstPage<FrontPageModel>();
const noticePage = form.getNoticePageCollection().getFirstPage<NoticePageModel>();
</script>