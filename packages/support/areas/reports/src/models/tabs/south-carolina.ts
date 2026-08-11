import * as zod from "zod";
import { ReportStatus } from "@api/scutties";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";


export interface ISouthCarolinaTab {
    readonly id: string;
    readonly uniqueIdentifier: string;
    readonly status: ReportStatus;
}

export interface ICreateSouthCarolinaTabModelOptions {
    id?: string;
    uniqueIdentifier: string;
    status: ReportStatus;
}

export interface ISouthCarolinaTabModel extends IModel<ISouthCarolinaTab>, ISouthCarolinaTab {
    uniqueIdentifier: string;
    status: ReportStatus;

    getSnapshot(): ISouthCarolinaTab;
}

export class SouthCarolinaTabModel extends Model<ISouthCarolinaTab> implements ISouthCarolinaTabModel {
    uniqueIdentifier: string;
    status: ReportStatus;

    constructor(options: ICreateSouthCarolinaTabModelOptions) {
        super(options.id);

        this.uniqueIdentifier = options.uniqueIdentifier;
        this.status = options.status;
    }

    public getSnapshot(): ISouthCarolinaTab {
        return {
            id: this.id,
            uniqueIdentifier: this.uniqueIdentifier,
            status: this.status
        };
    }

    /** Gets a copy of the current instance of the login model. */
    public copy(changes?: Partial<SouthCarolinaTabModel>): SouthCarolinaTabModel {
        return SouthCarolinaTabModel.create({
            ...this,
            ...changes
        });
    }

    /** A factory function to create a new instance of the south carolina tab model. */
    static create(options?: ICreateSouthCarolinaTabModelOptions): SouthCarolinaTabModel {
        return new SouthCarolinaTabModel({
            id: options?.id ?? crypto.randomUUID(),
            uniqueIdentifier: options?.uniqueIdentifier ?? "",
            status: options?.status ?? ReportStatus.pending
        });
    }

    protected getValidation(): IModelValidation<ISouthCarolinaTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            uniqueIdentifier: zod.string(),
            status: zod.enum(ReportStatus, { error: "Status must be one of: PENDING, SAVED, DELIVERED, VOIDED."})
        }));
    }
}