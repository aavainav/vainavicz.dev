import { IModule, IModuleConfigurator, IModuleInitializer, IServiceRegistration } from "@shrub/core";
import { WorkbenchModule } from "@support/workbench";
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
    }
}