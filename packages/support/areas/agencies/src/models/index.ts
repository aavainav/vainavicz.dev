import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IAgency {
    readonly id: string;
    readonly name: string;
}

export interface ICreateAgencyOptions {
    id?: string;
    name: string;
}

export interface IAgencyModel extends IModel<IAgency>, IAgency {
    name: string;

    getSnapshot(): IAgency;
}

export class AgencyModel extends Model<IAgency> implements IAgencyModel {
    public name: string;

    constructor(options: ICreateAgencyOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): IAgency {
        return {
            id: this.id,
            name: this.name
        };
    }

    static create(options: ICreateAgencyOptions): AgencyModel {
        return new AgencyModel({
            id: crypto.randomUUID(),
            name: options.name
        });
    }

    protected getValidation(): IModelValidation<IAgency, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}