import { IWorkspaceConfiguration, WorkspaceModule } from "@areas/workspace";
import { IModule, IModuleConfigurator } from "@shrub/core";

import { source } from "./source";

/** Defines atom.forms, as a project the workspace opens. */
export class FormsProjectModule implements IModule {
    readonly name = "project-forms";
    readonly dependencies = [WorkspaceModule];

    configure({ config }: IModuleConfigurator): void {
        config.get<IWorkspaceConfiguration>(IWorkspaceConfiguration).registerProject({
            file: { name: "forms.project.ts", source },
            id: "forms",
            order: 1,
            title: "atom.forms"
        });
    }
}
