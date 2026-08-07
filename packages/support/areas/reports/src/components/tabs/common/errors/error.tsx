import React from "react";
import { CCard } from "@common/ui/dist/components/card";
import { ICTabError, ErrorLevel } from "@common/ui/dist/components/nav-tab/nav-tab";

interface IErrorProps {
    /** The tab error to display. */
    readonly error: ICTabError;
}

/** Defines the error component, which will display the details of the tab error. */
export const Error = ({ error }: IErrorProps): React.JSX.Element => {
    return (
        <div className="errors__item mb-1">
            <CCard>
                <CCard.Header>
                    <h6>{error.title}</h6>
                </CCard.Header>
                <CCard.Body>
                    <p>{error.message}</p>
                </CCard.Body>
                <CCard.Footer>
                    <small className={`badge rounded-pill text-bg-danger`}>{ErrorLevel[error.errorLevel]}</small>
                </CCard.Footer>
            </CCard>
        </div>
    );
}