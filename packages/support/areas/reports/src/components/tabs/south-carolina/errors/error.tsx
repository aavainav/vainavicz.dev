import React from "react";

export enum ErrorLevel {
    info = "info",
    warning = "warning",
    error = "error",
    critical = "critical"
}

export interface IError {
    readonly title: string;
    readonly message: string;
    readonly errorLevel: ErrorLevel;
}

interface IErrorProps {
    readonly error: IError;
}

export const Error = ({ error }: IErrorProps): React.JSX.Element => {
    return (
        <div>
            <h6>{error.title}</h6>
            <p>{error.message}</p>
            <span className={`badge rounded-pill text-bg-danger`}>{ErrorLevel[error.errorLevel]}</span>
        </div>
    );
}