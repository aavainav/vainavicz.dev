import { createService, Singleton } from "@shrub/core";

export const IReportViewerService = createService<IReportViewerService>("forms-report-viewer-service");

export interface IReportViewerService {
    registerForm: (form: any) => void;
}



@Singleton
export class ReportViewerService implements IReportViewerService {
    private readonly _forms: Map<string, any> = new Map<string, any>();

    registerForm(form: any): void {

    }
}