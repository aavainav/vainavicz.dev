import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface ISearch {
    /** The unique identifier for the search model. */
    readonly id: string;
    /** The report identifier used to search for reports. */
    readonly reportIdentifier: string;
}

export interface ICreateSearchOptions {
    id?: string;
    reportIdentifier: string;
}

export interface ISearchModel extends IModel<ISearch>, ISearch {
    reportIdentifier: string;
    getSnapshot(): ISearch;
}

export class SearchModel extends Model<ISearch> implements ISearchModel {
    public reportIdentifier: string;

    constructor(options: ICreateSearchOptions) {
        super(options.id);

        this.reportIdentifier = options.reportIdentifier;
    }

    public getSnapshot(): ISearch {
        return {
            id: this.id,
            reportIdentifier: this.reportIdentifier
        };
    }

    static create(options: ICreateSearchOptions): SearchModel {
        return new SearchModel({
            id: options.id ?? crypto.randomUUID(),
            reportIdentifier: options.reportIdentifier
        });
    }

    protected getValidation(): IModelValidation<ISearch, this> {
        return createValidation(zod.object({
            id: zod.string(),
            reportIdentifier: zod.string().min(1, "Report identifier is required.")
        }));
    }
}