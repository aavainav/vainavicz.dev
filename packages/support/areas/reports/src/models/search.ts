import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

/** Defines the model for searching for a report. */
export interface ISearch {
    /** The unique identifier for the search model. */
    readonly id: string;
    /** The report identifier used to look up a report. */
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

/** The search model. */
export class SearchModel extends Model<ISearch> implements ISearchModel {
    readonly reportIdentifier: string;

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

    /** Gets a copy of the current instance of the search model. */
    public copy(changes?: Partial<SearchModel>): SearchModel {
        return SearchModel.create({
            ...this,
            ...changes
        });
    }

    /** A factory function for creating new search models. */
    static create(options?: ICreateSearchOptions): SearchModel {
        return new SearchModel({
            id: options?.id ?? crypto.randomUUID(),
            reportIdentifier: options?.reportIdentifier ?? ""
        });
    }

    protected getValidation(): IModelValidation<ISearch, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            // TODO: This needs to handle multiple different formats
            reportIdentifier: zod.string().regex(/^\d{14}$/, {
                message: "Must be exactly 14 digits long and contain no spaces or dashes"
            })
        }));
    }
}