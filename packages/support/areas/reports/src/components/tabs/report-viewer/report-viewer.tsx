import React from "react";

import { useService } from "@common/react";
import { ReportViewerPanel } from "@forms/report-viewer";

import { CAlert } from "@common/ui/dist/components/alert";
import { ICPaneContentProps } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { ReportViewerTabModel } from "../../../models";
import { IReportViewerTabService } from "../../../services";

interface IReportViewerTabProps extends ICPaneContentProps<ReportViewerTabModel> {
}

export default function ReportViewerTab({ success, errors }: IReportViewerTabProps): React.JSX.Element {
    const reportViewerTabService = useService<IReportViewerTabService>(IReportViewerTabService);

    return (
        <CPage>
            <CPageHeader title="Report Viewer" subtitle="A read-only rendering of the current report." borderVisibility="visible" />
            <CPageContent>
                {!success ? (
                    errors?.map((error, index) => (
                        <CAlert key={index} type="danger">{error.message}</CAlert>
                    ))
                ) : (
                    <ReportViewerPanel data={reportViewerTabService.model.data} options={{ isReadOnly: true }} />
                )}
            </CPageContent>
        </CPage>
    );
}
