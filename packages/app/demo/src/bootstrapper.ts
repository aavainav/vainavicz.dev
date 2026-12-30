import { IModuleBootstrapper } from "@common/module-loader";

/** Loads the demo app's module, and the sample modules it needs, in a chunk of its own. */
export const bootstrapper: IModuleBootstrapper = {
    name: "demo",
    load: () => import("./module").then(module => module.DemoModule)
};
