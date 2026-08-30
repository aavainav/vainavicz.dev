import { createService, Singleton } from "@shrub/core";
import { createParser } from "@common/zod";
import { s438CitationSchema, S438CitationForm } from "@support/workbench";
import { S438FormFactory } from "@forms/s438";

import { ReportViewerTabModel } from "../../models";
import { mapToCitation } from "../../utils";
import { INavTabService } from "../nav-tab";
import { ICreateModelResult, ITabService, ErrorLevel } from "./tab";
import { Mutable } from "../../utils/mutable";

export const IReportViewerTabService = createService<IReportViewerTabService>("area-report-report-viewer-tab-service");

export interface IReportViewerTabService extends ITabService<ReportViewerTabModel> {
}

@Singleton
export class ReportViewerTabService implements IReportViewerTabService {
    private readonly _model: ReportViewerTabModel;

    constructor(@INavTabService private readonly navTabService: INavTabService) {
    }

    get model(): ReportViewerTabModel {
        return this._model;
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

        const parser = createParser<S438CitationForm>(s438CitationSchema);
        const parseResult = parser.parse(report.serializedData);

        if (!parseResult.success) {
            return {
                success: false,
                errors: parseResult.error.issues.map((issue) => ({
                    title: issue.path.toString(),
                    message: issue.message,
                    errorLevel: ErrorLevel.error
                }))
            };
        }

        const citation = mapToCitation(report, parseResult.data);
        const form = await new S438FormFactory().createForm().initialize();

        (<Mutable<ReportViewerTabModel>>this._model) = ReportViewerTabModel.create({ form: form.populate(citation) });

        return { success: true };
    }

    setModel(model: ReportViewerTabModel) {
        (<Mutable<ReportViewerTabModel>>this._model) = model;
    }
}