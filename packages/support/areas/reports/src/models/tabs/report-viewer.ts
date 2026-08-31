import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";
import { IReportViewerData } from "@forms/core";

/** Defines the properties of the report viewer tab. */
export interface IReportViewerTab {
    readonly id: string;
    /** The report data mapped for the report viewer to load and render. */
    readonly data: IReportViewerData;
}

export interface ICreateReportViewerOptions {
    id?: string;
    data: IReportViewerData;
}

export interface IReportViewerTabModel extends IModel<IReportViewerTab>, IReportViewerTab {
    getSnapshot(): IReportViewerTab;
}

/** Defines the model for the report viewer tab. */
export class ReportViewerTabModel extends Model<IReportViewerTab> implements IReportViewerTabModel {
    public data: IReportViewerData;

    constructor(options: ICreateReportViewerOptions) {
        super(options.id);

        this.data = options.data;
    }

    public getSnapshot(): IReportViewerTab {
        return {
            id: this.id,
            data: this.data
        };
    }

    /** A factory function to create a new instance of the report viewer tab model. */
    static create(options: ICreateReportViewerOptions): ReportViewerTabModel {
        return new ReportViewerTabModel({
            id: options.id ?? crypto.randomUUID(),
            data: options.data
        });
    }

    protected getValidation(): IModelValidation<IReportViewerTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required.")
        }));
    }
}
