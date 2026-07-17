import { lazy } from "react";
import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";

import { EthosTabModel, ScionTabModel, SouthCarolinaTabModel } from "./models/tabs";

import { IReportService, ReportService } from "./services";
import { INavTabService, NavTabService } from "./services/nav-tab";
import { IReportClientService, ReportClientService } from "./services/client";

export class ReportModule implements IModule {
    readonly name = "report";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IReportOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<INavTabService, NavTabService>(INavTabService, NavTabService);
        registration.register<IReportService, ReportService>(IReportService, ReportService);
        registration.register<IReportClientService, ReportClientService>(IReportClientService, ReportClientService);
    }

    configure({ config, services }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);
        workbench.registerArea({
            name: "report",
            menu: {
                icon: "bi-file-earmark-text",
                title: "Report",
                subtitle: "Modify the report data",
                route: {
                    path: "/report/:id?",
                    lazy: () => import("./components").then(m => ({ Component: m.default }))
                }
            }
        });

        // Default tabs will always render in the navtabs.
        const navTabService = services.get<INavTabService>(INavTabService);
        navTabService.registerTab(
            "default",
            {
                tab: { name: "ethos", title: "Ethos", disabled: false },
                pane: {
                    title: "Ethos",
                    subtitle: "Use this tab for ethos related report support.",
                    content: lazy(() => import("./components/tabs/ethos")),
                    props: { create: (options) => EthosTabModel.create(options) }
                }
            }
        );

        navTabService.registerTab(
            "ok",
            {
                tab: { name: "oklahoma", title: "OK", disabled: true },
                pane: {
                    title: "Oklahoma",
                    subtitle: "Use this tab for ethos related report support.",
                    content: lazy(() => import("./components/tabs/ethos"))
                }
            }
        );

        navTabService.registerTabs(
            "sc",
            [
                {
                    tab: { name: "south-carolina", title: "SC", disabled: false },
                    pane: {
                        title: "South Carolina",
                        subtitle: "The south carolina SCUTTIES tab.",
                        content: lazy(() => import("./components/tabs/south-carolina")),
                        props: { create: (options) => SouthCarolinaTabModel.create(options) }
                    }
                },
                {
                    tab: { name: "scion", title: "Scion", disabled: false },
                    pane: {
                        title: "Scion",
                        subtitle: "The scion RMS support tab.",
                        content: lazy(() => import("./components/tabs/scion")),
                        props: { create: (options) => ScionTabModel.create(options) }
                    }
                }
            ]
        );
    }
}