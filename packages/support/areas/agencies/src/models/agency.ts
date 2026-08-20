import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IAgency {
    readonly id: string;
    readonly address1?: string;
    readonly address2?: string;
    readonly city?: string;
    readonly name: string;
    readonly ori: string;
    readonly state?: string;
    readonly zip: string;
}

export interface ICreateAgencyOptions {
    id?: string;
    address1?: string;
    address2?: string;
    city?: string;
    name: string;
    ori: string;
    state?: string;
    zip: string;
}

export interface IAgencyModel extends IModel<IAgency>, IAgency {
    address1?: string;
    address2?: string;
    city?: string;
    name: string;
    ori: string;
    state?: string;
    zip: string;

    getSnapshot(): IAgency;
}

export class AgencyModel extends Model<IAgency> implements IAgencyModel {
    public address1?: string;
    public address2?: string;
    public city?: string;
    public name: string;
    public ori: string;
    public state?: string;
    public zip: string;

    constructor(options: ICreateAgencyOptions) {
        super(options.id);

        this.address1 = options.address1;
        this.address2 = options.address2;
        this.city = options.city;
        this.name = options.name;
        this.ori = options.ori;
        this.state = options.state;
        this.zip = options.zip;
    }

    public getSnapshot(): IAgency {
        return {
            id: this.id,
            address1: this.address1,
            address2: this.address2,
            city: this.city,
            name: this.name,
            ori: this.ori,
            state: this.state,
            zip: this.zip,
        };
    }

    /** Gets a copy of the current instance of the agency model. */
    public copy(changes?: Partial<AgencyModel>): AgencyModel {
        return AgencyModel.create({
            ...this,
            ...changes
        });
    }

    static create(options?: ICreateAgencyOptions): AgencyModel {
        return new AgencyModel({
            id: crypto.randomUUID(),
            address1: options?.address1 ?? "",
            address2: options?.address2 ?? "",
            city: options?.city ?? "",
            name: options?.name ?? "",
            ori: options?.ori ?? "",
            state: options?.state ?? "",
            zip: options?.zip ?? "",
        });
    }

    protected getValidation(): IModelValidation<IAgency, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required."),
            ori: zod.string().min(1, "The agency ori is required.")
        }));
    }
}