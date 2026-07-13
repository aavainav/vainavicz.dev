import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface ISearch {
    /** The unique identifier for the search model. */
    readonly id: string;
    /** The value to search for. */
    readonly value: string;
    /** The area of the app to search. */
    readonly area: any;
}

export interface ICreateSearchOptions {
    id?: string;
    value?: string;
    area?: any;
}

export interface ISearchModel extends IModel<ISearch>, ISearch {
    value: string;
    area: any;

    getSnapshot(): ISearch;
}

export class SearchModel extends Model<ISearch> implements ISearchModel {
    readonly value: string;
    readonly area: any;

    constructor(options: ICreateSearchOptions) {
        super(options.id);

        this.value = options.value || "";
        this.area = options.area || { name: "", value: "" };
    }

    public getSnapshot(): ISearch {
        return {
            id: this.id,
            value: this.value,
            area: this.area
        };
    }

    static create(options?: ICreateSearchOptions): SearchModel {
        return new SearchModel({
            id: crypto.randomUUID(),
            value: options?.value,
            area: options?.area
        });
    }

    protected getValidation(): IModelValidation<ISearch, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            value: zod.string().min(1, "Agency name is required.")
        }));
    }
}