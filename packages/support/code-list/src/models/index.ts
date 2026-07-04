import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface ICodeList {
    readonly id: string;
    readonly name: string;
}

export interface ICreateCodeListOptions {
    id?: string;
    name: string;
}

export interface ICodeListModel extends IModel<ICodeList>, ICodeList {
    name: string;

    getSnapshot(): ICodeList;
}

export class CodeListModel extends Model<ICodeList> implements ICodeListModel {
    public name: string;

    constructor(options: ICreateCodeListOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): ICodeList {
        return {
            id: this.id,
            name: this.name
        };
    }

    static create(options: ICreateCodeListOptions): CodeListModel {
        return new CodeListModel({
            id: crypto.randomUUID(),
            name: options.name
        });
    }

    protected getValidation(): IModelValidation<ICodeList, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}