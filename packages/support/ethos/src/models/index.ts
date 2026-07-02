import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IEthos {
    readonly id: string;
    readonly name: string;
}

export interface ICreateEthosOptions {
    id?: string;
    name: string;
}

export interface IEthosModel extends IModel<IEthos>, IEthos {
    name: string;

    getSnapshot(): IEthos;
}

export class EthosModel extends Model<IEthos> implements IEthosModel {
    public name: string;

    constructor(options: ICreateEthosOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): IEthos {
        return {
            id: this.id,
            name: this.name
        };
    }

    static create(options: ICreateEthosOptions): EthosModel {
        return new EthosModel({
            id: crypto.randomUUID(),
            name: options.name
        });
    }

    protected getValidation(): IModelValidation<IEthos, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}