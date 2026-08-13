import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IForm {
    readonly id: string;
}

export interface ICreateFormOptions {
    id?: string;
}

export interface IFormModel extends IModel<IForm>, IForm {
    getSnapshot(): IForm;
}

export class FormModel extends Model<IForm> implements IFormModel {

    constructor(options: ICreateFormOptions) {
        super(options.id);
    }

    public getSnapshot(): IForm {
        return {
            id: this.id
        };
    }

    static create(options: ICreateFormOptions): FormModel {
        return new FormModel({
            id: crypto.randomUUID()
        });
    }

    protected getValidation(): IModelValidation<IForm, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required.")
        }));
    }
}