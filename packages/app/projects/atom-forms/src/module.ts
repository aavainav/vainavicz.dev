import { IWorkspaceConfiguration, WorkspaceModule } from "@areas/workspace";
import { IModule, IModuleConfigurator } from "@shrub/core";

import { output } from "./output";
import { source } from "./source";

/** Defines atom.forms, as a project the workspace opens. */
export class AtomFormsProjectModule implements IModule {
    readonly name = "project-atom-forms";
    readonly dependencies = [WorkspaceModule];

    configure({ config }: IModuleConfigurator): void {
        config.get<IWorkspaceConfiguration>(IWorkspaceConfiguration).registerProject({
            file: { name: "atom-forms.project.ts", source },
            id: "atom-forms",
            kind: "lib",
            order: 1,
            output,
            preview: () => import("./components/preview"),
            title: "atom.forms"
        });
    }
}
