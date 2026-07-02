import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface ISouthCarolina {
    readonly id: string;
    readonly name: string;
}

export interface ICreateSouthCarolinaOptions {
    id?: string;
    name: string;
}

export interface ISouthCarolinaModel extends IModel<ISouthCarolina>, ISouthCarolina {
    name: string;

    getSnapshot(): ISouthCarolina;
}

export class SouthCarolinaModel extends Model<ISouthCarolina> implements ISouthCarolinaModel {
    public name: string;

    constructor(options: ICreateSouthCarolinaOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): ISouthCarolina {
        return {
            id: this.id,
            name: this.name
        };
    }

    static create(options: ICreateSouthCarolinaOptions): SouthCarolinaModel {
        return new SouthCarolinaModel({
            id: crypto.randomUUID(),
            name: options.name
        });
    }

    protected getValidation(): IModelValidation<ISouthCarolina, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}