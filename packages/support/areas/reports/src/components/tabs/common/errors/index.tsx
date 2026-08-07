import React from "react";
import { ICTabError } from "@common/ui/dist/components/nav-tab/nav-tab";
import { COffCanvas } from "@common/ui/dist/components/off-canvas";

import { Error } from "./error";

interface IErrorsProps {
    /** A list of errors that occurred during the loading of the tab pane data. */
    readonly errors: Array<ICTabError>;
}

/** Defines the component that will host the list of errors that occurred during the loading of the tab pane data. */
export default function Errors({ errors }: IErrorsProps): React.JSX.Element {
    return (
        <COffCanvas id="errors">
            <COffCanvas.Header borderVisibility="visible"><h5>Errors</h5></COffCanvas.Header>
            <COffCanvas.Body>
                {errors.map((error, index) => {
                    return <Error key={index} error={error} />
                })}
            </COffCanvas.Body>
        </COffCanvas>
    );
}