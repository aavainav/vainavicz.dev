import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@core/model";

export interface IGeneral {
    readonly id: string;
    readonly name: string;
}

export interface ICreateGeneralOptions {
    id?: string;
    name: string;
}

export interface IGeneralModel extends IModel<IGeneral>, IGeneral {
    name: string;

    getSnapshot(): IGeneral;
}

export class GeneralModel extends Model<IGeneral> implements IGeneralModel {
    public name: string;

    constructor(options: ICreateGeneralOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): IGeneral {
        return {
            id: this.id,
            name: this.name
        };
    }

    static create(options: ICreateGeneralOptions): GeneralModel {
        return new GeneralModel({
            id: crypto.randomUUID(),
            name: options.name
        });
    }

    protected getValidation(): IModelValidation<IGeneral, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}