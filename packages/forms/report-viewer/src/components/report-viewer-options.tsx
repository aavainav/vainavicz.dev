import React from "react";
import { useService } from "@common/react";
import { IFormCatalogItem } from "@forms/catalog";
import { IControllerManager } from "@forms/core";

import { DayNightModeOption, SaveOption, ValidateOption } from "./options";
import { IReportViewerService } from "../services";

interface IFormViewerOptionsProps {
    /** The catalog item the form was loaded from; save is only offered when a mapper is registered to extract its data. */
    readonly catalogItem: IFormCatalogItem;
    /** The controllers belonging to the form the options act on. */
    readonly controllers: IControllerManager;
}

/** Defines a collection of functionality options rendered at the bottom of the report viewer. */
export const ReportViewerOptions = ({ catalogItem, controllers }: IFormViewerOptionsProps): React.JSX.Element => {
    const reportViewerService = useService<IReportViewerService>(IReportViewerService);

    return (
        <div id="report-viewer-options" className="d-flex position-fixed bottom-0 end-0 m-4">
            <ValidateOption controllers={controllers} />
            {reportViewerService.canSaveForm(catalogItem) && (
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
