import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface ICodeListValue {
    readonly id: string;
}

export interface ICreateCodeListValueOptions {
    id?: string;
}

export interface ICodeListValueModel extends IModel<ICodeListValue>, ICodeListValue {
    getSnapshot(): ICodeListValue;
}

export class CodeListValueModel extends Model<ICodeListValue> implements ICodeListValueModel {
    constructor(options: ICreateCodeListValueOptions) {
        super(options.id);
    }

    public getSnapshot(): ICodeListValue {
        return {
            id: this.id
        };
    }

    static create(options: ICreateCodeListValueOptions): CodeListValueModel {
        return new CodeListValueModel({
            id: crypto.randomUUID()
        });
    }

    protected getValidation(): IModelValidation<ICodeListValue, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required.")
        }));
    }
}