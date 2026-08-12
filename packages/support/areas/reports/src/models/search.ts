import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

/** Defines the model for searching for a report. */
export interface ISearch {
    /** The unique identifier for the search model. */
    readonly id: string;
    readonly dateOfIncident?: string;
    readonly driverFirstName?: string;
    readonly driverLastName?: string; 
    readonly incidentCity?: string;
    readonly incidentCounty?: string;
    readonly incidentStreet?: string;
    readonly reportIdentifier?: string;
}

export interface ICreateSearchOptions {
    id?: string;
    dateOfIncident?: string;
    driverFirstName?: string;
    driverLastName?: string; 
    incidentCity?: string;
    incidentCounty?: string;
    incidentStreet?: string;
    reportIdentifier?: string;
}

export interface ISearchModel extends IModel<ISearch>, ISearch {
    dateOfIncident?: string;
    driverFirstName?: string;
    driverLastName?: string; 
    incidentCity?: string;
    incidentCounty?: string;
    incidentStreet?: string;
    reportIdentifier?: string;

    getSnapshot(): ISearch;
}

/** The search model. */
export class SearchModel extends Model<ISearch> implements ISearchModel {
    readonly dateOfIncident?: string;
    readonly driverFirstName?: string;
    readonly driverLastName?: string; 
    readonly incidentCity?: string;
    readonly incidentCounty?: string;
    readonly incidentStreet?: string;
    readonly reportIdentifier?: string;

    constructor(options: ICreateSearchOptions) {
        super(options.id);

        this.dateOfIncident = options.dateOfIncident;
        this.driverFirstName = options.driverFirstName;
        this.driverLastName = options.driverLastName;
        this.incidentCity = options.incidentCity;
        this.incidentCounty = options.incidentCounty;
        this.incidentStreet = options.incidentStreet;
        this.reportIdentifier = options.reportIdentifier;
    }

    public getSnapshot(): ISearch {
        return {
            id: this.id,
            dateOfIncident: this.dateOfIncident,
            driverFirstName: this.driverFirstName,
            driverLastName: this.driverLastName,
            incidentCity: this.incidentCity,
            incidentCounty: this.incidentCounty,
            incidentStreet: this.incidentStreet,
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
            dateOfIncident: options?.dateOfIncident ?? "",
            driverFirstName: options?.driverFirstName ?? "",
            driverLastName: options?.driverLastName ?? "",
            incidentCity: options?.incidentCity ?? "",
            incidentCounty: options?.incidentCounty ?? "",
            incidentStreet: options?.incidentStreet ?? "",
            reportIdentifier: options?.reportIdentifier ?? "",
        });
    }

    protected getValidation(): IModelValidation<ISearch, this> {
        return createValidation(zod.object({
            id: zod.string(),
            dateOfIncident: zod.string().optional(),
            driverFirstName: zod.string().optional(),
            driverLastName: zod.string().optional(),
            incidentCity: zod.string().optional(),
            incidentCounty: zod.string().optional(),
            incidentStreet: zod.string().optional(),
            reportIdentifier: zod.string().optional(),
        }).superRefine((data, context) => {
                const hasError = Object.values(data).every(
                    (value, index) => {
                        if (index === 0) return true; 
                        return value === undefined || value === "" || value === null;
                    }
                );

                if (hasError) {
                    context.addIssue({
                        code: "custom",
                        message: "You must fill out at least one search field."
                    });
                }
            }
        ));
    }
}