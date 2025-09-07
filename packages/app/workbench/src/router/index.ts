import { RouteRecordSingleViewWithChildren } from "vue-router";
import { formViewerRoute, formCollectionRoute } from "@forms/form-viewer";


export const workbenchRoute: RouteRecordSingleViewWithChildren = {
  path: "/workbench",
  name: "Workbench",
  component: () => import("../components/workbench.vue"),
  children: [
    formCollectionRoute,
    formViewerRoute
  ]
};
