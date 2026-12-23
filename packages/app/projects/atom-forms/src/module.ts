import { IModule, IModuleConfigurator } from "@shrub/core";
import { IWorkspaceConfiguration, WorkspaceModule } from "@areas/workspace";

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
            note: "A form engine for law-enforcement paper forms, such as citations and crash reports, drawn on screen to look like the paper.",
            order: 1,
            preview: () => import("./components/preview"),
            title: "atom.forms"
        });
    }
}
