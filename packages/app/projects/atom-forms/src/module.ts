import { IWorkspaceConfiguration, WorkspaceModule } from "@areas/workspace";
import { IModule, IModuleConfigurator } from "@shrub/core";

import { source } from "./source";

/** Defines atom.forms, as a project the workspace opens. */
export class AtomFormsProjectModule implements IModule {
    readonly name = "project-atom-forms";
    readonly dependencies = [WorkspaceModule];

    configure({ config }: IModuleConfigurator): void {
        config.get<IWorkspaceConfiguration>(IWorkspaceConfiguration).registerProject({
            file: { editable: true, name: "atom-forms/main.tsx", source },
            id: "atom-forms",
            kind: "lib",
            order: 1,
            preview: () => import("./components/preview"),
            title: "atom.forms"
        });
    }
}
