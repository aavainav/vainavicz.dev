import React from "react";
import { IControllerManager } from "@forms/core";

import { DayNightModeOption, ValidateOption } from "./options";

interface IFormViewerOptionsProps {
    /** The controllers belonging to the form the options act on. */
    readonly controllers: IControllerManager;
}

/** Defines a collection of functionality options rendered at the bottom of the report viewer. */
export const ReportViewerOptions = ({ controllers }: IFormViewerOptionsProps): React.JSX.Element => {
    return (
        <div id="report-viewer-options" className="d-flex position-fixed bottom-0 end-0 m-4">
            <ValidateOption controllers={controllers} />
            <div className="ms-2">
                <DayNightModeOption />
            </div>
        </div>
    );
}
