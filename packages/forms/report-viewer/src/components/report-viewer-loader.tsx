import React from "react";
import { useService } from "@common/react";
import { FAsyncLoader } from "@forms/core";

import { ReportViewer } from "./report-viewer";
import { IFormRegistration, IReportViewerService } from "../services";


export default function ReportViewerLoader(): React.JSX.Element {
    const reportViewerService = useService<IReportViewerService>(IReportViewerService);

    return (
        <>
            <FAsyncLoader<Array<IFormRegistration>> op={() => reportViewerService.getForms()}>
                {(forms) => (
                    <ReportViewer />
                )}
            </FAsyncLoader>
            
        </>
    );
}