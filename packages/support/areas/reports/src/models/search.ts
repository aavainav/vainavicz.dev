import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

/** Defines the model for searching for a report. */
export interface ISearch {
    /** The unique identifier for the search model. */
    readonly id: string;
    /** The report identifier used to look up a report. */
    readonly reportIdentifier: string;
    readonly streetAddress?: string;
    readonly city?: string;
    readonly state?: string;
    readonly zipCode?: string;
}

export interface ICreateSearchOptions {
    id?: string;
    reportIdentifier: string;
    streetAddress?: string;
    city?: string;
    state?: string;
    zipCode?: string;
}

export interface ISearchModel extends IModel<ISearch>, ISearch {
    reportIdentifier: string;
    streetAddress?: string;
    city?: string;
    state?: string;
    zipCode?: string;

    getSnapshot(): ISearch;
}

/** The search model. */
export class SearchModel extends Model<ISearch> implements ISearchModel {
    readonly reportIdentifier: string;
    readonly streetAddress?: string;
    readonly city?: string;
    readonly state?: string;
    readonly zipCode?: string;

    constructor(options: ICreateSearchOptions) {
        super(options.id);

        this.reportIdentifier = options.reportIdentifier;
        this.streetAddress = options.streetAddress;
        this.city = options.city;
        this.state = options.state;
        this.zipCode = options.zipCode;
    }

    public getSnapshot(): ISearch {
        return {
            id: this.id,
            reportIdentifier: this.reportIdentifier,
            streetAddress: this.streetAddress,
            city: this.city,
            state: this.state,
            zipCode: this.zipCode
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
            reportIdentifier: options?.reportIdentifier ?? "",
            streetAddress: options?.streetAddress,
            city: options?.city,
            state: options?.state,
            zipCode: options?.zipCode
        });
    }

    protected getValidation(): IModelValidation<ISearch, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            reportIdentifier: zod.string().min(1, "The agency report identifier is required."),
        }));
    }
}