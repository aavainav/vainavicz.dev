import { RouteRecordRaw } from "vue-router";
import FormViewer from "../components/form-viewer.vue";
import FormCollection from "../components/form-collection.vue";

export const formViewerRoute: RouteRecordRaw = {
  path: "forms/:id",
  name: "FormViewer",
  component: FormViewer
};

export const formCollectionRoute: RouteRecordRaw = {
  path: "forms",
  name: "FormCollection",
  component: FormCollection
};
