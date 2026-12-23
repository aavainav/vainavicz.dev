import { IModule, IModuleConfigurator } from "@shrub/core";
import { IWorkspaceConfiguration, WorkspaceModule } from "@areas/workspace";

import { source } from "./source";

/** Defines atom.workbench, as a project the workspace opens. */
export class AtomWorkbenchProjectModule implements IModule {
    readonly name = "project-atom-workbench";
    readonly dependencies = [WorkspaceModule];

    configure({ config }: IModuleConfigurator): void {
        config.get<IWorkspaceConfiguration>(IWorkspaceConfiguration).registerProject({
            file: { name: "atom-workbench/main.tsx", source },
            id: "atom-workbench",
            kind: "app",
            note: "The back-office app this site's shell is modelled on, where an agency manages its users, ticket numbers and reports.",
            order: 2,
            preview: () => import("./components/preview"),
            title: "atom.workbench"
        });
    }
}
