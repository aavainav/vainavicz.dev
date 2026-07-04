import { lazy } from "react";
import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";
import { ISouthCarolinaService, SouthCarolinaService } from "./services";

export class SouthCarolinaModule implements IModule {
    readonly name = "south-carolina";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(ISouthCarolinaOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<ISouthCarolinaService, SouthCarolinaService>(ISouthCarolinaService, SouthCarolinaService);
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