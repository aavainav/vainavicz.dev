import { lazy } from "react";
import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";
import { IReportService, ReportService } from "./services";
import { INavTabService, NavTabService } from "./services/nav-tab";

export class ReportModule implements IModule {
    readonly name = "report";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(ISouthCarolinaOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<INavTabService, NavTabService>(INavTabService, NavTabService);
        registration.register<IReportService, ReportService>(IReportService, ReportService);
    }

    configure({ config, services }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);
        workbench.registerArea({
            name: "report",
            title: "Report",
            menu: {
                icon: "bi-file-earmark-text",
                title: "Report",
                route: {
                    path: "/report",
                    lazy: () => import("./components/").then(m => ({ Component: m.default }))
                }
            }
        });

        const navTabService = services.get<INavTabService>(INavTabService);
        navTabService.registerTab(
            "ethos",
            {
                tab: { name: "ethos", title: "Ethos", disabled: false },
                pane: {
                    title: "Ethos",
                    subtitle: "Use this tab for ethos related report support.",
                    // TODO: Is this the best way to do lazy loading?
                    component: lazy(() => import("./components/tabs/ethos"))
                }
            }
        );

        navTabService.registerTab(
            "south-carolina",
            {
                tab: { name: "south-carolina", title: "SC", disabled: false },
                pane: {
                    title: "South Carolina",
                    subtitle: "Use this tab for South Carolina related report support.",
                    // TODO: Is this the best way to do lazy loading?
                    component: lazy(() => import("./components/tabs/south-carolina"))
                }
            }
        );
    }
}