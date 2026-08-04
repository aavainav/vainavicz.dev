import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IIllinoisTab {
    readonly id: string;
    readonly name: string;
}

export interface ICreateIllinoisOptions {
    id?: string;
    name: string;
}

export interface IIllinoisTabModel extends IModel<IIllinoisTab>, IIllinoisTab {
    name: string;

    getSnapshot(): IIllinoisTab;
}

export class IllinoisTabModel extends Model<IIllinoisTab> implements IIllinoisTabModel {
    public name: string;

    constructor(options: ICreateIllinoisOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): IIllinoisTab {
        return {
            id: this.id,
            name: this.name
        };
    }

    /** A factory function to create a new instance of the illinois tab model. */
    static create(options: ICreateIllinoisOptions): IllinoisTabModel {
        return new IllinoisTabModel({
            id: crypto.randomUUID(),
            name: options.name
        });
    }

    protected getValidation(): IModelValidation<IIllinoisTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}