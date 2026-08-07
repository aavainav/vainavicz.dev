import { IModel } from "@common/model";

export declare enum TabErrorLevel {
    /** Informational or helpful messages and tips. */
    info = "info",
    /** A warning message that does not block the user. */
    warning = "warning",
    /** An error that prevents user action or submission. */
    error = "error",
    /** TODO: Do I need this level? */
    critical = "critical"
}

export interface ITabError {
    /** The title for the error. */
    readonly title: string;
    /** The message for the error. */
    readonly message: string;
    /** The error level. */
    readonly errorLevel: TabErrorLevel;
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