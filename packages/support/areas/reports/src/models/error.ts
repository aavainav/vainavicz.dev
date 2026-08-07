/** Defines the error levels. */
export enum ErrorLevel {
    /** Informational or helpful messages and tips. */
    info = "info",
    /** A warning message that does not block the user. */
    warning = "warning",
    /** An error that prevents user action or submission. */
    error = "error",
}

export interface IError {
    /** The title for the error. */
    readonly title: string;
    /** The message for the error. */
    readonly message: string;
    /** The error level. */
    readonly errorLevel: ErrorLevel;
}