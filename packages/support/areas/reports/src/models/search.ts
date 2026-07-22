import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";
import { IWorkbenchArea } from "@support/workbench/src/services/area";

export interface ISearch {
    /** The unique identifier for the search model. */
    readonly id: string;
    /** The value to search for. */
    readonly value: string;
    /** The area of the app to search. */
    readonly area: IWorkbenchArea;
}

export interface ICreateSearchOptions {
    id?: string;
    value?: string;
    area: IWorkbenchArea;
}

export interface ISearchModel extends IModel<ISearch>, ISearch {
    value: string;
    area: IWorkbenchArea;

    getSnapshot(): ISearch;
}

/** The search model. */
export class SearchModel extends Model<ISearch> implements ISearchModel {
    readonly value: string;
    readonly area: IWorkbenchArea;

    constructor(options: ICreateSearchOptions) {
        super(options.id);

        this.value = options.value ?? "";
        this.area = options.area;
    }

    public getSnapshot(): ISearch {
        return {
            id: this.id,
            value: this.value,
            area: this.area
        };
    }

    /** Gets a copy of the current instance of the search model. */
    public copy(changes?: Partial<SearchModel>): SearchModel {
        return SearchModel.create({
            ...this,
            ...changes
        });
    }

    static create(options: ICreateSearchOptions): SearchModel {
        return new SearchModel({
            id: options?.id ?? crypto.randomUUID(),
            value: options?.value,
            area: options.area
        });
    }

    protected getValidation(): IModelValidation<ISearch, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            // TODO: This needs to handle multiple different formats
            value: zod.string().regex(/^\d{14}$/, {
                message: "Must be exactly 14 digits long and contain no spaces or dashes"
            })
        }));
    }
}