import { RouteRecordSingleViewWithChildren } from "vue-router";
import { formViewerRoute, formCollectionRoute } from "@forms/form-viewer";
import Workbench from "../components/workbench.vue";

export const workbenchRoute: RouteRecordSingleViewWithChildren = {
    path: "/workbench",
    name: "Workbench",
    component: Workbench,
    children: [
        formCollectionRoute,
        formViewerRoute
    ]
};
