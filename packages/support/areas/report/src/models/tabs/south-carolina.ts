import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

/** The south carolina report status. This is based on the statuses used at SCUTTIES. */
export enum SouthCarolinaStatus {
    pending = "PENDING",
    saved = "SAVED",
    voided = "VOIDED",
    delivered = "DELIVERED",
}

export interface ISouthCarolinaTab {
    readonly id: string;
    readonly status: SouthCarolinaStatus;
}

export interface ICreateSouthCarolinaTabModelOptions {
    id?: string;
    status: SouthCarolinaStatus;
}

export interface ISouthCarolinaTabModel extends IModel<ISouthCarolinaTab>, ISouthCarolinaTab {
    status: SouthCarolinaStatus;

    getSnapshot(): ISouthCarolinaTab;
}

export class SouthCarolinaTabModel extends Model<ISouthCarolinaTab> implements ISouthCarolinaTabModel {
    status: SouthCarolinaStatus;

    constructor(options: ICreateSouthCarolinaTabModelOptions) {
        super(options.id);

        this.status = options.status;
    }

    public getSnapshot(): ISouthCarolinaTab {
        return {
            id: this.id,
            status: this.status
        };
    }

    /** A factory function to create a new instance of the south carolina tab model. */
    static create(options: ICreateSouthCarolinaTabModelOptions): SouthCarolinaTabModel {
        return new SouthCarolinaTabModel({
            id: crypto.randomUUID(),
            status: options.status
        });
    }

    protected getValidation(): IModelValidation<ISouthCarolinaTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            status: zod.enum(SouthCarolinaStatus, { error: "Status must be one of: PENDING, SAVED, DELIVERED, VOIDED."})
        }));
    }
}