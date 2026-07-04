import { lazy } from "react";
import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";
import { IAgencyService, AgencyService } from "./services";

export class AgencyModule implements IModule {
    readonly name = "agency";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IAgencyOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IAgencyService, AgencyService>(IAgencyService, AgencyService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);

        workbench.registerTab(
            "south-carolina-tab",
            {
                tab: {
                    name: "south-carolina",
                    title: "SC",
                    // TODO: Default this in the nav tab service.
                    disabled: false,
                },
                pane: {
                    title: "South Carolina",
                    subtitle: "Use this tab for South Carolina related support.",
                    component: lazy(() => import("./components"))
                }
            });
    }
}