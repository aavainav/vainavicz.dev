import { lazy } from "react";
import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { ReportViewerModule } from "@forms/report-viewer";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";

import { 
    INavTabService, 
    IReportService, 
    ISearchService, 
    NavTabService, 
    ReportService, 
    SearchService 
} from "./services";

import { 
    IEthosTabService,
    IFloridaTabService,
    IIllinoisTabService,
    IOklahomaTabService,
    IReportViewerTabService,
    IScionTabService, 
    ISouthCarolinaTabService, 
    EthosTabService,
    FloridaTabService,
    IllinoisTabService,
    OklahomaTabService,
    ReportViewerTabService,
    ScionTabService,
    SouthCarolinaTabService
} from "./services/tabs";

export class ReportModule implements IModule {
    readonly name = "report";
    readonly dependencies = [WorkbenchModule, ReportViewerModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(IReportOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<INavTabService, NavTabService>(INavTabService, NavTabService);
        registration.register<IReportService, ReportService>(IReportService, ReportService);
        registration.register<ISearchService, SearchService>(ISearchService, SearchService);

        // register tab services
        registration.register<IEthosTabService, EthosTabService>(IEthosTabService, EthosTabService);
        registration.register<IFloridaTabService, FloridaTabService>(IFloridaTabService, FloridaTabService);
        registration.register<IIllinoisTabService, IllinoisTabService>(IIllinoisTabService, IllinoisTabService);
        registration.register<IOklahomaTabService, OklahomaTabService>(IOklahomaTabService, OklahomaTabService);
        registration.register<IReportViewerTabService, ReportViewerTabService>(IReportViewerTabService, ReportViewerTabService);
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
                lazy: () => import("./components/report-loader").then(module => ({ Component: module.default }))
            }
        );

        // Default tabs will always render in the navtabs.
        const navTabService = services.get<INavTabService>(INavTabService);
        navTabService.registerTabs(
            "default",
            [
                {
                    tab: { name: "ethos", title: "Ethos", disabled: false },
                    pane: {
                        content: lazy(() => import("./components/tabs/ethos").then(module => ({ default: module.EthosTab }))),
                        resolveProps: () => services.get<IEthosTabService>(IEthosTabService).createModel()
                    }
                },
                {
                    tab: { name: "report-viewer", title: "Report Viewer", disabled: false },
                    pane: {
                        content: lazy(() => import("./components/tabs/report-viewer").then(module => ({ default: module.ReportViewerTab }))),
                        resolveProps: () => services.get<IReportViewerTabService>(IReportViewerTabService).createModel()
                    }
                 }
            ]
        );

        navTabService.registerTab(
            "fl",
            {
                tab: { name: "florida", title: "FL", disabled: true },
                pane: {
                    content: lazy(() => import("./components/tabs/florida").then(module => ({ default: module.FloridaTab }))),
                    resolveProps: () => services.get<IFloridaTabService>(IFloridaTabService).createModel()
                }
            }
        );

        navTabService.registerTab(
            "il",
            {
                tab: { name: "illinois", title: "IL", disabled: true },
                pane: {
                    content: lazy(() => import("./components/tabs/illinois").then(module => ({ default: module.IllinoisTab }))),
                    resolveProps: () => services.get<IIllinoisTabService>(IIllinoisTabService).createModel()
                }
            }
        );

        navTabService.registerTab(
            "ok",
            {
                tab: { name: "oklahoma", title: "OK", disabled: true },
                pane: {
                    content: lazy(() => import("./components/tabs/oklahoma").then(module => ({ default: module.OklahomaTab }))),
                    resolveProps: () => services.get<IOklahomaTabService>(IOklahomaTabService).createModel()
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
                        resolveProps: () => services.get<ISouthCarolinaTabService>(ISouthCarolinaTabService).createModel()
                    }
                },
                {
                    tab: { name: "scion", title: "Scion", disabled: false },
                    pane: {
                        content: lazy(() => import("./components/tabs/south-carolina").then(module => ({ default: module.ScionTab }))),
                        resolveProps: () => services.get<IScionTabService>(IScionTabService).createModel()
                    }
                }
            ]
        );
    }
}