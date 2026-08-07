import { IModel } from "@common/model";

export enum ErrorLevel {
    info = "info",
    warning = "warning",
    error = "error",
    critical = "critical"
}

export interface ITabError {
    /** The title for the error. */
    readonly title: string;
    /** The message for the error. */
    readonly message: string;
    /** The error level. */
    readonly errorLevel: ErrorLevel;
}

/** Defines the base interface for tab services. */
export interface ITabService<TModel extends IModel<any>> {
    /** A factory function for fetching and creating the data model required for their respective tab. */
    createModel: (uniqueIdentifier: string) => Promise<ICreateModelResult<TModel>>;
}

/** Defines the result of creating the tab model. */
export interface ICreateModelResult<TModel> {
    /** An indicator that the model creation process was successful. */
    readonly success: boolean;
    /** The created model instance. */
    readonly model: TModel;
    /** The model was created successfully, no errors returned. */
    readonly errors?: Array<ITabError>;
}