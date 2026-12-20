import { IWorkspaceConfiguration, WorkspaceModule } from "@areas/workspace";
import { IModule, IModuleConfigurator } from "@shrub/core";

import { output } from "./output";
import { source } from "./source";

/** Defines vainavicz.dev, this site, as a project the workspace opens. */
export class VainaviczDevProjectModule implements IModule {
    readonly name = "project-vainavicz-dev";
    readonly dependencies = [WorkspaceModule];

    configure({ config }: IModuleConfigurator): void {
        config.get<IWorkspaceConfiguration>(IWorkspaceConfiguration).registerProject({
            file: { name: "vainavicz-dev.project.ts", source },
            id: "vainavicz-dev",
            kind: "site",
            order: 3,
            output,
            preview: () => import("./components/preview"),
            title: "vainavicz.dev"
        });
    }
}
