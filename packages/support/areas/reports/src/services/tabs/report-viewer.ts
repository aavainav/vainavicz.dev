import { createService, Singleton } from "@shrub/core";

import { ReportViewerTabModel } from "../../models";
import { getStateFromOri } from "../../utils";
import { INavTabService } from "../nav-tab";
import { notAvailableError, reportDataMappers } from "./report-data-mappers";
import { ICreateModelResult, ITabService, ErrorLevel } from "./tab";
import { Mutable } from "../../utils/mutable";

export const IReportViewerTabService = createService<IReportViewerTabService>("area-report-report-viewer-tab-service");

export interface IReportViewerTabService extends ITabService<ReportViewerTabModel> {
}

@Singleton
export class ReportViewerTabService implements IReportViewerTabService {
    private readonly _model: ReportViewerTabModel;

    constructor(
        @INavTabService private readonly navTabService: INavTabService) {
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

        const stateAbbreviation = getStateFromOri(report.id, report.agencyOri);
        const mapper = reportDataMappers[stateAbbreviation];

        if (!mapper) {
            return { success: false, errors: [notAvailableError] };
        }

        const mapResult = await mapper(report);

        if (!mapResult.success) {
            return { success: false, errors: mapResult.errors };
        }

        (<Mutable<ReportViewerTabModel>>this._model) = ReportViewerTabModel.create({ data: mapResult.data });

        return { success: true };
    }

    setModel(model: ReportViewerTabModel) {
        (<Mutable<ReportViewerTabModel>>this._model) = model;
    }
}
