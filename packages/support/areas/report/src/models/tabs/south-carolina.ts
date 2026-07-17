import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface ISouthCarolinaTab {
    readonly id: string;
    readonly name: string;
}

export interface ICreateSouthCarolinaTabModelOptions {
    id?: string;
    name: string;
}

export interface ISouthCarolinaTabModel extends IModel<ISouthCarolinaTab>, ISouthCarolinaTab {
    name: string;

    getSnapshot(): ISouthCarolinaTab;
}

export class SouthCarolinaTabModel extends Model<ISouthCarolinaTab> implements ISouthCarolinaTabModel {
    public name: string;

    constructor(options: ICreateSouthCarolinaTabModelOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): ISouthCarolinaTab {
        return {
            id: this.id,
            name: this.name
        };
    }

    /** A factory function to create a new instance of the south carolina tab model. */
    static create(options: ICreateSouthCarolinaTabModelOptions): SouthCarolinaTabModel {
        return new SouthCarolinaTabModel({
            id: crypto.randomUUID(),
            name: options.name
        });
    }

    protected getValidation(): IModelValidation<ISouthCarolinaTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}