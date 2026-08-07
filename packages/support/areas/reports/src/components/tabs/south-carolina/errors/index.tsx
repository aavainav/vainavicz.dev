import React from "react";
import { COffCanvas } from "@common/ui/dist/components/off-canvas";

import { IError, Error } from "./error";

interface IErrorsProps {
    readonly errors: Array<IError>;
}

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