import React from "react";
import { IFormCatalogItem } from "@forms/catalog";
import { IControllerManager } from "@forms/core";

import { DayNightModeOption, SaveOption, ValidateOption } from "./options";

interface IFormViewerOptionsProps {
    /** The catalog item the form was loaded from; save is only offered when it publishes an extract hook. */
    readonly catalogItem: IFormCatalogItem;
    /** The controllers belonging to the form the options act on. */
    readonly controllers: IControllerManager;
}

/** Defines a collection of functionality options rendered at the bottom of the report viewer. */
export const ReportViewerOptions = ({ catalogItem, controllers }: IFormViewerOptionsProps): React.JSX.Element => {
    return (
        <div id="report-viewer-options" className="d-flex position-fixed bottom-0 end-0 m-4">
            <ValidateOption controllers={controllers} />
            {catalogItem.extract && (
                <div className="ms-2">
                    <SaveOption catalogItem={catalogItem} controllers={controllers} />
                </div>
            )}
            <div className="ms-2">
                <DayNightModeOption />
            </div>
        </div>
    );
}
