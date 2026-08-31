import { ComponentType } from "react";
import { IFormInstance } from "@api/ethos";
import { createParser } from "@common/zod";
import { IFormCatalogService, IFormComponentProps } from "@forms/catalog";
import { IReportViewerData } from "@forms/core";
import { s438CitationSchema, S438CitationForm } from "@support/workbench";
import { createService, Singleton } from "@shrub/core";

import { ReportViewerTabModel } from "../../models";
import { getStateFromOri, mapToCitation } from "../../utils";
import { INavTabService } from "../nav-tab";
import { ICreateModelResult, ITabError, ITabService, ErrorLevel } from "./tab";
import { Mutable } from "../../utils/mutable";

export const IReportViewerTabService = createService<IReportViewerTabService>("area-report-report-viewer-tab-service");

export interface IReportViewerTabService extends ITabService<ReportViewerTabModel> {
    /** The component that renders the resolved form, or undefined if the report's form type isn't registered with the form catalog. */
    readonly Component: ComponentType<IFormComponentProps> | undefined;
}

/**
 * Maps a report to the form catalog identity used to render it, and parses the report's raw
 * serialized data into the shape the catalog item's `populate` callback expects. Add an entry
 * here for each (state, formType) combination the report viewer should support.
 */
interface IReportFormRegistryEntry {
    readonly catalogName: string;
    readonly catalogVersion: string;
    resolveData(report: IFormInstance): { success: true; data: IReportViewerData } | { success: false; errors: Array<ITabError> };
}

const reportFormRegistry = new Map<string, IReportFormRegistryEntry>([
    ["sc:citation", {
        catalogName: "S438 Citation Form",
        catalogVersion: "1.0",
        resolveData: (report) => {
            const parser = createParser<S438CitationForm>(s438CitationSchema);
            const parseResult = parser.parse(report.serializedData!);

            if (!parseResult.success) {
                return {
                    success: false,
                    errors: parseResult.error.issues.map(issue => ({
                        title: issue.path.toString(),
                        message: issue.message,
                        errorLevel: ErrorLevel.error
                    }))
                };
            }

            return { success: true, data: mapToCitation(report, parseResult.data) as unknown as IReportViewerData };
        }
    }]
]);

@Singleton
export class ReportViewerTabService implements IReportViewerTabService {
    private readonly _model: ReportViewerTabModel;
    private readonly _Component: ComponentType<IFormComponentProps> | undefined;

    constructor(
        @INavTabService private readonly navTabService: INavTabService,
        @IFormCatalogService private readonly formCatalogService: IFormCatalogService) {
    }

    get model(): ReportViewerTabModel {
        return this._model;
    }

    get Component(): ComponentType<IFormComponentProps> | undefined {
        return this._Component;
    }

    async createModel(): Promise<ICreateModelResult> {
        const report = this.navTabService.report;

        if (!report.serializedData) {
            return {
                success: false,
                errors: [
                    {
                        title: "Error",
                        message: `No serialized data could be found for report: ${report.uniqueIdentifier}`,
                        errorLevel: ErrorLevel.error
                    }
                ]
            };
        }

        const stateAbbreviation = getStateFromOri(report.id, report.agencyOri);
        const formTypeCategory = report.formType.toLowerCase().includes("citation") ? "citation" : "crash";
        const registryEntry = reportFormRegistry.get(`${stateAbbreviation}:${formTypeCategory}`);

        if (!registryEntry) {
            return {
                success: false,
                errors: [
                    {
                        title: "Not Available",
                        message: "Report Viewer isn't available for this report type yet.",
                        errorLevel: ErrorLevel.info
                    }
                ]
            };
        }

        const dataResult = registryEntry.resolveData(report);

        if (!dataResult.success) {
            return { success: false, errors: dataResult.errors };
        }

        const catalogItem = await this.formCatalogService.get(registryEntry.catalogName, registryEntry.catalogVersion);
        const form = await new catalogItem.formFactory().createForm().initialize();
        const populated = catalogItem.populate ? await catalogItem.populate(form, dataResult.data) : form;

        (<Mutable<ComponentType<IFormComponentProps> | undefined>>this._Component) = await catalogItem.component();
        (<Mutable<ReportViewerTabModel>>this._model) = ReportViewerTabModel.create({ form: populated });

        return { success: true };
    }

    setModel(model: ReportViewerTabModel) {
        (<Mutable<ReportViewerTabModel>>this._model) = model;
    }
}
