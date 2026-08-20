import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface ICodeList {
    readonly id: string;
}

export interface ICreateCodeListOptions {
    id?: string;
}

export interface ICodeListModel extends IModel<ICodeList>, ICodeList {
    getSnapshot(): ICodeList;
}

export class CodeListModel extends Model<ICodeList> implements ICodeListModel {
    constructor(options: ICreateCodeListOptions) {
        super(options.id);
    }

    public getSnapshot(): ICodeList {
        return {
            id: this.id
        };
    }

    /** Gets a copy of the current instance of the code list model. */
    public copy(changes?: Partial<CodeListModel>): CodeListModel {
        return CodeListModel.create({
            ...this,
            ...changes
        });
    }

    static create(options?: ICreateCodeListOptions): CodeListModel {
        return new CodeListModel({
            id: crypto.randomUUID()
        });
    }

    protected getValidation(): IModelValidation<ICodeList, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required.")
        }));
    }
}