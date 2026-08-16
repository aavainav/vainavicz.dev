import { lazy } from "react";
import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";

import { reportLoader } from "./components/report-loader";

import { INavTabService, NavTabService } from "./services/nav-tab";
import { IReportService, ReportService } from "./services/report";
import { 
    IEthosTabService,
    IFloridaTabService,
    IIllinoisTabService,
    IOklahomaTabService,
    IScionTabService, 
    ISouthCarolinaTabService, 
    EthosTabService,
    FloridaTabService,
    IllinoisTabService,
    OklahomaTabService,
    ScionTabService,
    SouthCarolinaTabService
} from "./services/tabs";

export class ReportModule implements IModule {
    readonly name = "report";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IReportOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<INavTabService, NavTabService>(INavTabService, NavTabService);
        registration.register<IReportService, ReportService>(IReportService, ReportService);

        // register tab services
        registration.register<IEthosTabService, EthosTabService>(IEthosTabService, EthosTabService);
        registration.register<IFloridaTabService, FloridaTabService>(IFloridaTabService, FloridaTabService);
        registration.register<IIllinoisTabService, IllinoisTabService>(IIllinoisTabService, IllinoisTabService);
        registration.register<IOklahomaTabService, OklahomaTabService>(IOklahomaTabService, OklahomaTabService);
        registration.register<IScionTabService, ScionTabService>(IScionTabService, ScionTabService);
        registration.register<ISouthCarolinaTabService, SouthCarolinaTabService>(ISouthCarolinaTabService, SouthCarolinaTabService);
    }

    configure({ config, services }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);
        workbench.registerArea({
            name: "reports",
            menu: {
                icon: "journals",
                title: "Reports",
                subtitle: "Modify the report data",
                route: {
                    path: "/reports",
                    lazy: () => import("./components").then(module => ({ Component: module.default }))
                }
            }
        });

        workbench.registerChildRoute(
            "workbench", 
            { 
                path: "/report/:stateAbbreviation/:uniqueIdentifier", 
                lazy: () => import("./components/report-details").then(module => ({ Component: module.default })),
                loader: reportLoader
            }
        );

        // Default tabs will always render in the navtabs.
        const navTabService = services.get<INavTabService>(INavTabService);
        navTabService.registerTab(
            "default",
            {
                tab: { name: "ethos", title: "Ethos", disabled: false },
                pane: {
                    content: lazy(() => import("./components/tabs/ethos").then(module => ({ default: module.EthosTab }))),
                    resolveProps: (context) => services.get<IEthosTabService>(IEthosTabService).createModel(context.uniqueIdentifier)
                }
            }
        );

        navTabService.registerTab(
            "fl",
            {
                tab: { name: "florida", title: "FL", disabled: true },
                pane: {
                    content: lazy(() => import("./components/tabs/florida").then(module => ({ default: module.FloridaTab }))),
                    resolveProps: (context) => services.get<IFloridaTabService>(IFloridaTabService).createModel(context.uniqueIdentifier)
                }
            }
        );

        navTabService.registerTab(
            "il",
            {
                tab: { name: "illinois", title: "IL", disabled: true },
                pane: {
                    content: lazy(() => import("./components/tabs/illinois").then(module => ({ default: module.IllinoisTab }))),
                    resolveProps: (context) => services.get<IIllinoisTabService>(IIllinoisTabService).createModel(context.uniqueIdentifier)
                }
            }
        );

        navTabService.registerTab(
            "ok",
            {
                tab: { name: "oklahoma", title: "OK", disabled: true },
                pane: {
                    content: lazy(() => import("./components/tabs/oklahoma").then(module => ({ default: module.OklahomaTab }))),
                    resolveProps: (context) => services.get<IOklahomaTabService>(IOklahomaTabService).createModel(context.uniqueIdentifier)
                }
            }
        );

        navTabService.registerTabs(
            "sc",
            [
                {
                    tab: { name: "south-carolina", title: "SC", disabled: false },
                    pane: {
                        content: lazy(() => import("./components/tabs/south-carolina").then(module => ({ default: module.SouthCarolinaTab }))),
                        resolveProps: (context) => services.get<ISouthCarolinaTabService>(ISouthCarolinaTabService).createModel(context.uniqueIdentifier)
                    }
                },
                {
                    tab: { name: "scion", title: "Scion", disabled: false },
                    pane: {
                        content: lazy(() => import("./components/tabs/south-carolina").then(module => ({ default: module.ScionTab }))),
                        resolveProps: (context) => services.get<IScionTabService>(IScionTabService).createModel(context.uniqueIdentifier)
                    }
                }
            ]
        );
    }
}