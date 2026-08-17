import * as zod from "zod";
import { ReportStatus } from "@api/scutties";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

// TODO: I should probably have this in a base class or something. 
export type SouthCarolinaFormType = "citation" | "crash";

export interface ISouthCarolinaTab {
    readonly id: string;
    readonly formType: SouthCarolinaFormType;
    readonly status: ReportStatus;
}

export interface ICreateSouthCarolinaTabModelOptions {
    id?: string;
    formType: SouthCarolinaFormType;
    status: ReportStatus;
}

export interface ISouthCarolinaTabModel extends IModel<ISouthCarolinaTab>, ISouthCarolinaTab {
    formType: SouthCarolinaFormType;
    status: ReportStatus;

    getSnapshot(): ISouthCarolinaTab;
}

export class SouthCarolinaTabModel extends Model<ISouthCarolinaTab> implements ISouthCarolinaTabModel {
    formType: SouthCarolinaFormType;
    status: ReportStatus;

    constructor(options: ICreateSouthCarolinaTabModelOptions) {
        super(options.id);

        this.formType = options.formType;
        this.status = options.status;
    }

    public getSnapshot(): ISouthCarolinaTab {
        return {
            id: this.id,
            formType: this.formType,
            status: this.status
        };
    }

    /** Gets a copy of the current instance of the south carolina model. */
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
            formType: options?.formType ?? "citation",
            status: options?.status ?? ReportStatus.pending
        });
    }

    protected getValidation(): IModelValidation<ISouthCarolinaTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            status: zod.enum(ReportStatus, { error: "Status must be one of: PENDING, SAVED, DELIVERED, VOIDED."})
        }));
    }
}