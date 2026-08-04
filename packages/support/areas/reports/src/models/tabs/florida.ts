import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IFloridaTab {
    readonly id: string;
    readonly name: string;
}

export interface ICreateFloridaOptions {
    id?: string;
    name: string;
}

export interface IFloridaTabModel extends IModel<IFloridaTab>, IFloridaTab {
    name: string;

    getSnapshot(): IFloridaTab;
}

export class FloridaTabModel extends Model<IFloridaTab> implements IFloridaTabModel {
    public name: string;

    constructor(options: ICreateFloridaOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): IFloridaTab {
        return {
            id: this.id,
            name: this.name
        };
    }

    /** A factory function to create a new instance of the florida tab model. */
    static create(options: ICreateFloridaOptions): FloridaTabModel {
        return new FloridaTabModel({
            id: crypto.randomUUID(),
            name: options.name
        });
    }

    protected getValidation(): IModelValidation<IFloridaTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}