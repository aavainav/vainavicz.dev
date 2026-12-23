import { IModule, IModuleConfigurator } from "@shrub/core";
import { IWorkspaceConfiguration, WorkspaceModule } from "@areas/workspace";

import { source } from "./source";

/** Defines the control panel, as a project the workspace opens: a demo of switching the site's own modules on and off. */
export class ControlPanelProjectModule implements IModule {
    readonly name = "project-control-panel";
    readonly dependencies = [WorkspaceModule];

    configure({ config }: IModuleConfigurator): void {
        config.get<IWorkspaceConfiguration>(IWorkspaceConfiguration).registerProject({
            file: { name: "control-panel/bootstrapper.ts", source },
            id: "control-panel",
            kind: "demo",
            note: "Switches the site's own modules on and off, without deploying new code.",
            order: 4,
            preview: () => import("./components/preview"),
            title: "control-panel"
        });
    }
}
