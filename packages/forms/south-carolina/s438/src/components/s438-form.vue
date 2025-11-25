<template>
    <f-form :form="formProps.form">
        <f-async-loader :op="() => formProps.form.getFrontPageCollection()">
            <template v-slot:default="props: PageCollection">
                <f-page-collection :page-collection="props">
                    <template v-slot:default="page: FrontPageModel">
                        <front-page :front-page="page" />
                    </template>
                </f-page-collection>
            </template>
        </f-async-loader>
        
        <f-async-loader :op="() => formProps.form.getNoticePageCollection()">
            <template v-slot:default="props: PageCollection">
                <f-page-collection :page-collection="props">
                    <template v-slot:default="page: NoticePageModel">
                        <notice-page :notice-page="page" />
                    </template>
                </f-page-collection>
            </template>
        </f-async-loader>
    </f-form>
</template>

<script setup lang="ts">
import { FAsyncLoader, FForm, FPageCollection, PageCollection } from "@forms/core";
import { FrontPageModel } from "../models/front-page/front-page";
import { NoticePageModel } from "../models/notice-page/notice-page";
import { S438FormModel } from "../models/s438-form";

import FrontPage from "./front-page/front-page.vue";
import NoticePage from "./notice-page/notice-page.vue";

interface IS438FormProps {
    form: S438FormModel;
}

const formProps = defineProps<IS438FormProps>();
</script>