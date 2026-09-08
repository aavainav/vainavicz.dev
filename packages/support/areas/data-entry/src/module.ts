import { FormCatalogModule } from "@forms/catalog";
import { ReportViewerModule } from "@forms/report-viewer";
import { IModule, IModuleConfigurator, IServiceRegistration } from "@shrub/core";
import { IWorkbenchConfiguration, WorkbenchModule } from "@support/workbench";

import { IDataEntryService, DataEntryService } from "./services";

/** Defines the data entry module, the area a user enters data into one of the forms assigned to their agency from. */
export class DataEntryModule implements IModule {
    readonly name = "data-entry";
    readonly dependencies = [WorkbenchModule, ReportViewerModule, FormCatalogModule];

    configureServices(registration: IServiceRegistration): void {
        registration.register<IDataEntryService, DataEntryService>(IDataEntryService, DataEntryService);
    }

    configure({ config }: IModuleConfigurator): void {
        const workbench = config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration);
        workbench.registerArea({
            name: "data-entry",
            menu: {
                icon: "pencil-square",
                title: "Data Entry",
                subtitle: "Enter data into one of your agency's forms",
                route: {
                    path: "/data-entry",
                    lazy: () => import("./components").then(module => ({ Component: module.DataEntry }))
                }
            }
        });

        workbench.registerChildRoute(
            "workbench",
            {
                path: "/data-entry/:formConfigurationId",
                lazy: () => import("./components/form").then(module => ({ Component: module.DataEntryFormLoader }))
            }
        );
    }
}
