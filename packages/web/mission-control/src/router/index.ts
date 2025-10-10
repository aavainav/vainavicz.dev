import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: "/", name: "dashboard", component: () => import("@app/dashboard").then(m => m.Dashboard) },
        { path: "/demo", name: "component-demo", component: () => import("@forms/component-demo").then(m => m.FComponentDemo), props: { model: {} } },
        //{ path: "/forms", name: "forms-collection", component: () => import("@forms/form-viewer").then(m => m.FormCollection) },
        { path: "/forms/:id", name: "form-viewer", component: () => import("@forms/form-viewer").then(m => m.FFormViewer) },
        { path: "/:pathMatch(.*)*", name: "not-found", component: () => import("@web/mission-control/src/components/not-found.vue") }
    ],
});

export default router;