import { lazy } from "react";
import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";

import { IEthosProps } from "./components";
import { IEthosService, EthosService } from "./services";

export class EthosModule implements IModule {
    readonly name = "ethos";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IS438CitationWorkerPoolOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IEthosService, EthosService>(IEthosService, EthosService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);

        workbench.registerTab(
            "ethos-tab",
            {
                tab: {
                    name: "ethos",
                    title: "Ethos",
                    // TODO: Default this in the nav tab service.
                    disabled: false,
                },
                pane: {
                    title: "Ethos",
                    subtitle: "Use this tab for Ethos related support.",
                    component: lazy(() => import("./components")),
                    props: typeof IEthosProps
                }
            });
    }
}