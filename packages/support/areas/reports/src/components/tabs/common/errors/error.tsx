import React from "react";
import { ICTabError, ErrorLevel } from "@common/ui/dist/components/nav-tab/nav-tab";

interface IErrorProps {
    /** The tab error to display. */
    readonly error: ICTabError;
}

/** Defines the error component, which will display the details of the tab error. */
export const Error = ({ error }: IErrorProps): React.JSX.Element => {
    return (
        <div>
            <h6>{error.title}</h6>
            <p>{error.message}</p>
            <span className={`badge rounded-pill text-bg-danger`}>{ErrorLevel[error.errorLevel]}</span>
        </div>
    );
}