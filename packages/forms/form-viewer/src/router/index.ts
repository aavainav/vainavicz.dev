import { RouteRecordRaw } from "vue-router";

export const formViewerRoute: RouteRecordRaw = {
  path: "forms/:id",
  name: "FormViewer",
  component: () => import("../components/form-viewer.vue")
};

export const formCollectionRoute: RouteRecordRaw = {
  path: "forms",
  name: "FormCollection",
  component: () => import("../components/form-collection.vue")
};
