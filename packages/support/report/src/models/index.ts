import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IReport {
    readonly id: string;
    readonly name: string;
}

export interface ICreateReportOptions {
    id?: string;
    name: string;
}

export interface IReportModel extends IModel<IReport>, IReport {
    name: string;

    getSnapshot(): IReport;
}

export class ReportModel extends Model<IReport> implements IReportModel {
    public name: string;

    constructor(options: ICreateReportOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): IReport {
        return {
            id: this.id,
            name: this.name
        };
    }

    static create(options: ICreateReportOptions): ReportModel {
        return new ReportModel({
            id: crypto.randomUUID(),
            name: options.name
        });
    }

    protected getValidation(): IModelValidation<IReport, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}