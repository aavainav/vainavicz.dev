import { IModel } from "@common/model";

/** Defines the error level for the tab error. */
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
    /** The model associated with the tab. */
    readonly model: TModel;
    /** A factory function for fetching and creating the data model required for their respective tab. */
    createModel: () => Promise<ICreateModelResult>;
    /** Sets the model in the tab to the updated model passed in. */
    setModel: (model: TModel) => void;
}

/** Defines the result of creating the tab model. */
export interface ICreateModelResult {
    /** An indicator that the model creation process was successful. */
    readonly success: boolean;
    /** The model was created successfully, no errors returned. */
    readonly errors?: Array<ITabError>;
}