import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IScionTab {
    readonly id: string;
    readonly name: string;
}

export interface ICreateScionOptions {
    id: string;
    name: string;
}

export interface IScionTabModel extends IModel<IScionTab>, IScionTab {
    name: string;

    getSnapshot(): IScionTab;
}

export class ScionTabModel extends Model<IScionTab> implements IScionTabModel {
    public name: string;

    constructor(options: ICreateScionOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): IScionTab {
        return {
            id: this.id,
            name: this.name
        };
    }

    /** A factory function to create a new instance of the Scion tab model. */
    static create(options?: ICreateScionOptions): ScionTabModel {
        return new ScionTabModel({
            id: options?.id ?? crypto.randomUUID(),
            name: options?.name ?? ""
        });
    }

    protected getValidation(): IModelValidation<IScionTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}