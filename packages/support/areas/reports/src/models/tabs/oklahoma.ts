import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IOklahomaTab {
    readonly id: string;
    readonly name: string;
}

export interface ICreateOklahomaOptions {
    id?: string;
    name: string;
}

export interface IOklahomaTabModel extends IModel<IOklahomaTab>, IOklahomaTab {
    name: string;

    getSnapshot(): IOklahomaTab;
}

export class OklahomaTabModel extends Model<IOklahomaTab> implements IOklahomaTabModel {
    public name: string;

    constructor(options: ICreateOklahomaOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): IOklahomaTab {
        return {
            id: this.id,
            name: this.name
        };
    }

    /** A factory function to create a new instance of the oklahoma tab model. */
    static create(options: ICreateOklahomaOptions): OklahomaTabModel {
        return new OklahomaTabModel({
            id: crypto.randomUUID(),
            name: options.name
        });
    }

    protected getValidation(): IModelValidation<IOklahomaTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}