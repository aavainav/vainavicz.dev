import { createParser } from "@common/zod";
import { createService, Singleton } from "@shrub/core";
import {
    s438CitationSchema, 
    IScionClientService, 
    S438CitationForm
} from "@support/workbench";

import { ScionTabModel } from "../../models";
import { INavTabService } from "../nav-tab";
import { ICreateModelResult, ITabService, ErrorLevel } from "./tab";
import { Mutable } from "../../utils/mutable";

export const IScionTabService = createService<IScionTabService>("area-report-scion-tab-service");

export interface IScionTabService extends ITabService<ScionTabModel> {
}

@Singleton
export class ScionTabService implements IScionTabService {
    private readonly _model: ScionTabModel;

    constructor(
        @INavTabService private readonly navTabService: INavTabService,
        @IScionClientService private readonly scionClientService: IScionClientService) {
    }

    get model(): ScionTabModel {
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
                errors: parseResult.error.issues.map((issue) => {
                    return {
                        title: issue.path.toString(),
                        message: issue.message,
                        errorLevel: ErrorLevel.error
                    }
                }) 
            };
        }

        const masterRecordNumber = parseResult.data.data.masterRecordNumber;
        if (!masterRecordNumber) {
            return { 
                success: false,
                errors: [
                    {
                        title: "Master Record Number",
                        message: "The master record number was not set for the current report.",
                        errorLevel: ErrorLevel.error
                    }
                ] 
            };
        }

        const extractResponse = await this.scionClientService.extract(masterRecordNumber);

        if (!extractResponse.success && extractResponse.error) {
            return { 
                success: false,
                errors: [
                    {
                        title: "Error",
                        message: extractResponse.error,
                        errorLevel: ErrorLevel.error
                    }
                ] 
            };
        }

        (<Mutable<ScionTabModel>>this._model) = ScionTabModel.create({ data: extractResponse.result });

        return { success: true };
    }

    setModel(model: ScionTabModel) {
        (<Mutable<ScionTabModel>>this._model) = model;
    }
}