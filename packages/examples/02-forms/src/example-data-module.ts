import { IModule, IModuleConfigurator } from "@shrub/core";
import { IModuleBootstrapper, IReportViewerConfiguration, ReportViewerModule } from "@forms/report-viewer";

/**
 * Demonstrates how a host app supplies report data to the report viewer: registers a data provider that maps
 * whatever raw data it has (here, a static stand-in) into the shape the target catalog form expects.
 */
export class ExampleDataModule implements IModule {
    readonly name = "example-data";
    readonly dependencies = [ReportViewerModule];

    async configure({ config }: IModuleConfigurator): Promise<void> {
        config.get<IReportViewerConfiguration>(IReportViewerConfiguration).registerDataProvider({
            getData: async () => ({ name: "S438 Citation Form", version: "1.0", type: "citation" })
        });
    }
}

export const exampleDataBootstrapper: IModuleBootstrapper = () => () => Promise.resolve(ExampleDataModule);
