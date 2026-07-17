import { lazy } from "react";
import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";

import { IReportService, ReportService } from "./services";
import { INavTabService, NavTabService } from "./services/nav-tab";
import { IReportClientService, ReportClientService } from "./services/client";
import { EthosModel, ICreateEthosOptions } from "./models/tabs/ethos";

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

        // TODO: Is there a better way to do this?
        const navTabService = services.get<INavTabService>(INavTabService);
        navTabService.registerTab(
            "ethos",
            {
                tab: { name: "ethos", title: "Ethos", disabled: false },
                pane: {
                    title: "Ethos",
                    subtitle: "Use this tab for ethos related report support.",
                    content: lazy(() => import("./components/tabs/ethos")),
                    props: {
                        title: "TEST",
                        subtitle: "TEST",
                        create: (options: ICreateEthosOptions) => EthosModel.create(options)
                    }
                }
            }
        );

        navTabService.registerTab(
            "oklahoma",
            {
                tab: { name: "oklahoma", title: "OK", disabled: true },
                pane: {
                    title: "Oklahoma",
                    subtitle: "Use this tab for ethos related report support.",
                    content: lazy(() => import("./components/tabs/ethos")),
                    props: {
                        title: "TEST",
                        subtitle: "TEST",
                        create: (options: ICreateEthosOptions) => EthosModel.create(options)
                    }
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
                    content: lazy(() => import("./components/tabs/south-carolina")),
                    props: {
                        title: "TEST",
                        subtitle: "TEST",
                        create: (options: ICreateEthosOptions) => EthosModel.create(options)
                    }
                }
            }
        );
    }
}