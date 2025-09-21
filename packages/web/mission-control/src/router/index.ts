import { createRouter, createWebHistory } from "vue-router";
//import { workbenchRoute } from "@app/workbench";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: "/", name: "dashboard", component: () => import("@app/dashboard").then(m => m.Dashboard) },
        { path: "/forms", name: "forms-collection", component: () => import("@forms/form-viewer").then(m => m.FormCollection) },
        { path: "/forms/:id", name: "form-viewer", component: () => import("@forms/form-viewer").then(m => m.FormViewer) },
        { path: "/:pathMatch(.*)*", name: "not-found", component: () => import("@web/mission-control/src/components/not-found.vue") },
        { path: "/error", name: "error", component: () => import("@web/mission-control/src/components/error.vue") }
    ],
}); 

//router.addRoute(workbenchRoute);

export default router;