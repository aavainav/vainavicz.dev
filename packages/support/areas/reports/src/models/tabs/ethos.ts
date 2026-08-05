import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IEthosTab {
    readonly id: string;
    readonly name: string;
}

export interface ICreateEthosOptions {
    id?: string;
    name: string;
}

export interface IEthosTabModel extends IModel<IEthosTab>, IEthosTab {
    name: string;

    getSnapshot(): IEthosTab;
}

export class EthosTabModel extends Model<IEthosTab> implements IEthosTabModel {
    public name: string;

    constructor(options: ICreateEthosOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): IEthosTab {
        return {
            id: this.id,
            name: this.name
        };
    }

    /** A factory function to create a new instance of the ethos tab model. */
    static create(options?: ICreateEthosOptions): EthosTabModel {
        return new EthosTabModel({
            id: options?.id ?? crypto.randomUUID(),
            name: options?.name ?? ""
        });
    }

    protected getValidation(): IModelValidation<IEthosTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}