import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";
import { FormModel } from "@forms/core";

/** Defines the properties of the report viewer tab. */
export interface IReportViewerTab {
    readonly id: string;
    /** The form model of the report viewer. This form model is used to initialize and populate data in the report viewer. */
    readonly form: FormModel;
}

export interface ICreateReportViewerOptions {
    id?: string;
    form: FormModel;
}

export interface IReportViewerTabModel extends IModel<IReportViewerTab>, IReportViewerTab {
    getSnapshot(): IReportViewerTab;
}

/** Defines the model for the report viewer tab. */
export class ReportViewerTabModel extends Model<IReportViewerTab> implements IReportViewerTabModel {
    public form: FormModel;

    constructor(options: ICreateReportViewerOptions) {
        super(options.id);

        this.form = options.form;
    }

    public getSnapshot(): IReportViewerTab {
        return {
            id: this.id,
            form: this.form
        };
    }

    /** A factory function to create a new instance of the report viewer tab model. */
    static create(options: ICreateReportViewerOptions): ReportViewerTabModel {
        return new ReportViewerTabModel({
            id: options.id ?? crypto.randomUUID(),
            form: options.form
        });
    }

    protected getValidation(): IModelValidation<IReportViewerTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required.")
        }));
    }
}