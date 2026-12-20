import { IWorkspaceConfiguration, WorkspaceModule } from "@areas/workspace";
import { IModule, IModuleConfigurator } from "@shrub/core";

import { output } from "./output";
import { source } from "./source";

/** Defines atom.workbench, as a project the workspace opens. */
export class AtomWorkbenchProjectModule implements IModule {
    readonly name = "project-atom-workbench";
    readonly dependencies = [WorkspaceModule];

    configure({ config }: IModuleConfigurator): void {
        config.get<IWorkspaceConfiguration>(IWorkspaceConfiguration).registerProject({
            file: { name: "atom-workbench.project.ts", source },
            id: "atom-workbench",
            kind: "app",
            order: 2,
            output,
            preview: () => import("./components/preview"),
            title: "atom.workbench"
        });
    }
}
