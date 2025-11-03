import { Component } from "vue";
import FrontPage from "../components/front-page/front-page.vue";
import NoticePage from "../components/notice-page/notice-page.vue";

interface IPageComponentMap {
    component: Component;
    propName: string;
}

export const pageComponentMap: { [key: string]: IPageComponentMap } = {
    "frontPage": { component: FrontPage, propName: "frontPageModel" },
    "noticePage": { component: NoticePage, propName: "noticePageModel" }
};