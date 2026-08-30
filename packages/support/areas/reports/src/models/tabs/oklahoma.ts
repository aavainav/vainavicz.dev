import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IOklahomaTab {
    readonly id: string;
}

export interface ICreateOklahomaOptions {
    id?: string;
}

export interface IOklahomaTabModel extends IModel<IOklahomaTab>, IOklahomaTab {
    getSnapshot(): IOklahomaTab;
}

/** Defines the model for the report viewer tab. */
export class OklahomaTabModel extends Model<IOklahomaTab> implements IOklahomaTabModel {
    constructor(options: ICreateOklahomaOptions) {
        super(options.id);
    }

    public getSnapshot(): IOklahomaTab {
        return {
            id: this.id
        };
    }

    /** A factory function to create a new instance of the oklahoma tab model. */
    static create(options?: ICreateOklahomaOptions): OklahomaTabModel {
        return new OklahomaTabModel({
            id: crypto.randomUUID()
        });
    }

    protected getValidation(): IModelValidation<IOklahomaTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required.")
        }));
    }
}