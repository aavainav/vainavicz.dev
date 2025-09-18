import { Component } from "vue";
import FirstPage from "../components/first-page/first-page.vue";
import SecondPage from "../components/second-page/second-page.vue";

interface IPageComponentMap {
    component: Component;
    propName: string;
}

export const pageComponentMap: { [key: string]: IPageComponentMap } = {
    "firstPage": { component: FirstPage, propName: "firstPageModel" },
    "secondPage": { component: SecondPage, propName: "secondPageModel" },
};