import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IScionTab {
    readonly id: string;
}

export interface ICreateScionOptions {
    id: string;
}

export interface IScionTabModel extends IModel<IScionTab>, IScionTab {
    getSnapshot(): IScionTab;
}

export class ScionTabModel extends Model<IScionTab> implements IScionTabModel {
    constructor(options: ICreateScionOptions) {
        super(options.id);
    }

    public getSnapshot(): IScionTab {
        return {
            id: this.id
        };
    }

    /** A factory function to create a new instance of the Scion tab model. */
    static create(options?: ICreateScionOptions): ScionTabModel {
        return new ScionTabModel({
            id: options?.id ?? crypto.randomUUID()
        });
    }

    protected getValidation(): IModelValidation<IScionTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required.")
        }));
    }
}