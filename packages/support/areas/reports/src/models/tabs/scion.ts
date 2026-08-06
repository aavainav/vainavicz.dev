import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IScionTab {
    readonly id: string;
    readonly data: unknown;
}

export interface ICreateScionOptions {
    id?: string;
    data?: unknown;
}

export interface IScionTabModel extends IModel<IScionTab>, IScionTab {
    getSnapshot(): IScionTab;
}

export class ScionTabModel extends Model<IScionTab> implements IScionTabModel {
    public ori: string;
    public data: unknown;

    constructor(options: ICreateScionOptions) {
        super(options.id);

        this.data = options.data;
    }

    public getSnapshot(): IScionTab {
        return {
            id: this.id,
            data: this.data
        };
    }

    /** A factory function to create a new instance of the Scion tab model. */
    static create(options?: ICreateScionOptions): ScionTabModel {
        return new ScionTabModel({
            id: options?.id ?? crypto.randomUUID(),
            data: options?.data
        });
    }

    protected getValidation(): IModelValidation<IScionTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required.")
        }));
    }
}
