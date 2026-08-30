import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IFloridaTab {
    readonly id: string;
}

export interface ICreateFloridaOptions {
    id?: string;
}

export interface IFloridaTabModel extends IModel<IFloridaTab>, IFloridaTab {
    getSnapshot(): IFloridaTab;
}

/** Defines the model for the florida tab. */
export class FloridaTabModel extends Model<IFloridaTab> implements IFloridaTabModel {
    constructor(options: ICreateFloridaOptions) {
        super(options.id);
    }

    public getSnapshot(): IFloridaTab {
        return {
            id: this.id
        };
    }

    /** A factory function to create a new instance of the florida tab model. */
    static create(options?: ICreateFloridaOptions): FloridaTabModel {
        return new FloridaTabModel({
            id: crypto.randomUUID()
        });
    }

    protected getValidation(): IModelValidation<IFloridaTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required.")
        }));
    }
}