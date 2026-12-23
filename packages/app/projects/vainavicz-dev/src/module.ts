import { IModule, IModuleConfigurator, IServiceRegistration } from "@shrub/core";
import { IWorkspaceConfiguration, WorkspaceModule } from "@areas/workspace";

import { ICompositionService, CompositionService } from "./services/composition";
import { source } from "./source";

/** Defines vainavicz.dev, this site, as a project the workspace opens. */
export class VainaviczDevProjectModule implements IModule {
    readonly name = "project-vainavicz-dev";
    readonly dependencies = [WorkspaceModule];

    configureServices(registration: IServiceRegistration): void {
        registration.register<ICompositionService, CompositionService>(ICompositionService, CompositionService);
    }

    configure({ config }: IModuleConfigurator): void {
        config.get<IWorkspaceConfiguration>(IWorkspaceConfiguration).registerProject({
            file: { editable: true, name: "vainavicz-dev/main.tsx", source },
            id: "vainavicz-dev",
            kind: "site",
            note: "This site: a portfolio laid out as an IDE, put together from shrub modules.",
            order: 3,
            preview: () => import("./components/preview"),
            title: "vainavicz.dev"
        });
    }
}
