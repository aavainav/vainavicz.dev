import { IModel } from "@common/model";

/** Defines the base interface for tab services. */
export interface ITabService<TModel extends IModel<any>> {
    /** A factory function for fetching and creating the data model required for their respective tab. */
    createModel: (uniqueIdentifier: string) => Promise<ICreateModelResult<TModel>>;
}

/** Defines the result of creating the tab model. */
export interface ICreateModelResult<TModel> {
    /** An indicator whether the creation of the model was successful or not. */
    readonly success: boolean;
    /** The created model. If at any point in the creation process this fails, the model will be undefined. */
    readonly model?: TModel;
    /** An error message if the model creation process failed. */
    readonly error?: string;
}