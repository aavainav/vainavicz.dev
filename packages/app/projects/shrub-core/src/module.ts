import { IWorkspaceConfiguration, WorkspaceModule } from "@areas/workspace";
import { IModule, IModuleConfigurator } from "@shrub/core";

import { source } from "./source";

/** Defines @shrub/core, the module loader and DI container this site is built on, as a project the workspace opens. */
export class ShrubCoreProjectModule implements IModule {
    readonly name = "project-shrub-core";
    readonly dependencies = [WorkspaceModule];

    configure({ config }: IModuleConfigurator): void {
        config.get<IWorkspaceConfiguration>(IWorkspaceConfiguration).registerProject({
            file: { name: "shrub-core/main.ts", source },
            id: "shrub-core",
            kind: "dep",
            order: 4,
            preview: () => import("./components/preview"),
            title: "@shrub/core"
        });
    }
}
