import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: "/", name: "dashboard", component: () => import("@app/dashboard").then(m => m.Dashboard) },
        // TODO: child routes?
        { path: "/forms", name: "forms", component: () => import("@forms/workbench").then(m => m.FWorkbench) },
        { path: "/forms/catalog", name: "form-catalog", component: () => import("@forms/catalog").then(m => m.FFormCatalog) },
        { path: "/forms/:id", name: "form-viewer", component: () => import("@forms/form-viewer").then(m => m.FFormViewer), props: true },
        { path: "/:pathMatch(.*)*", name: "not-found", component: () => import("@web/mission-control/src/components/not-found.vue") }
    ],
});

export default router;