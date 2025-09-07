import { createRouter, createWebHistory } from "vue-router";
import { workbenchRoute } from "@app/workbench/src/router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "dashboard",
      // route level code-splitting
      // this generates a separate chunk (Workbench.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import("@app/dashboard/dist/components/dashboard.vue"),
    },
    // ...other routes...
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: () => import("@web/mission-control/src/components/not-found.vue")
    },
    {
      path: "/error",
      name: "error",
      component: () => import("@web/mission-control/src/components/error.vue"),
    }
  ],
}); 

router.addRoute(workbenchRoute);

export default router;
