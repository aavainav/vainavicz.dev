import { IModule, IModuleConfigurator } from "@shrub/core";
import { IReportViewerData } from "@forms/core";
import { IReportViewerConfiguration, ReportViewerModule } from "@forms/report-viewer";
import { IModuleBootstrapper } from "@forms/workbench";

import { mockCitations } from "./mock-citation-data";

/**
 * Demonstrates how a host app supplies report data to the report viewer: registers a data provider that maps
 * whatever raw data it has (here, one of the mock citations in mock-citation-data.ts) into the shape the target
 * catalog form expects. Switch scenarios via the `?citation=full` or `?citation=minimal` query param to see
 * S438FormModel.populate() handle citations with and without owner/vehicle data.
 */
export class ExampleDataModule implements IModule {
    readonly name = "example-data";
    readonly dependencies = [ReportViewerModule];

    async configure({ config }: IModuleConfigurator): Promise<void> {
        config.get<IReportViewerConfiguration>(IReportViewerConfiguration).registerDataProvider({
            getData: async context => (mockCitations[context.searchParams.get("citation") ?? "full"] ?? mockCitations.full) as unknown as IReportViewerData
        });
    }
}

export const bootstrapper: IModuleBootstrapper = () => () => Promise.resolve(ExampleDataModule);
