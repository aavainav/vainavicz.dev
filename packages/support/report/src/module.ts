import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";
import { IReportService, ReportService } from "./services";

export class ReportModule implements IModule {
    readonly name = "report";
    readonly dependencies = [WorkbenchModule];

    initialize({ settings }: IModuleInitializer): void {
        //settings.bindToOptions(ISouthCarolinaOptions);
    }

    configureServices(registration: IServiceRegistration): void {
        registration.register<IReportService, ReportService>(IReportService, ReportService);
    }

    configure({ config }: IModuleConfigurator): void {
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
    }
}