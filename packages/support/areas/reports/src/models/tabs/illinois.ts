import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IIllinoisTab {
    readonly id: string;
}

export interface ICreateIllinoisOptions {
    id?: string;
}

export interface IIllinoisTabModel extends IModel<IIllinoisTab>, IIllinoisTab {
    getSnapshot(): IIllinoisTab;
}

/** Defines the model for the illinois tab. */
export class IllinoisTabModel extends Model<IIllinoisTab> implements IIllinoisTabModel {
    constructor(options: ICreateIllinoisOptions) {
        super(options.id);
    }

    public getSnapshot(): IIllinoisTab {
        return {
            id: this.id
        };
    }

    /** A factory function to create a new instance of the illinois tab model. */
    static create(options?: ICreateIllinoisOptions): IllinoisTabModel {
        return new IllinoisTabModel({
            id: crypto.randomUUID()
        });
    }

    protected getValidation(): IModelValidation<IIllinoisTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required.")
        }));
    }
}