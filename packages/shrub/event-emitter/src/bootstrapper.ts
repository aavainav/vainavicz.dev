import { ISiteModuleBootstrapper } from "@shrub-app/workbench";

/** What main.tsx lists for the module: its name and category, and the import of it. */
export const bootstrapper: ISiteModuleBootstrapper = {
    category: "events",
    name: "event-emitter",
    load: () => import("./module").then(module => module.EventEmitterModule)
};
