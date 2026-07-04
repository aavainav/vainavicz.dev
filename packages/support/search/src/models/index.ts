import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface ISearch {
    readonly id: string;
    readonly name: string;
}

export interface ICreateSearchOptions {
    id?: string;
    name: string;
}

export interface ISearchModel extends IModel<ISearch>, ISearch {
    name: string;

    getSnapshot(): ISearch;
}

export class SearchModel extends Model<ISearch> implements ISearchModel {
    public name: string;

    constructor(options: ICreateSearchOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): ISearch {
        return {
            id: this.id,
            name: this.name
        };
    }

    static create(options: ICreateSearchOptions): SearchModel {
        return new SearchModel({
            id: crypto.randomUUID(),
            name: options.name
        });
    }

    protected getValidation(): IModelValidation<ISearch, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}