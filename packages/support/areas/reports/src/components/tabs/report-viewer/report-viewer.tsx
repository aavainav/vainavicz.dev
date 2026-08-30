import React from "react";

import { useService } from "@common/react";
import { ReportViewerBootstrapper } from "@forms/report-viewer";

import { CAlert } from "@common/ui/dist/components/alert";
import { ICPaneContentProps } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { ReportViewerTabModel } from "../../../models";
import { IReportViewerTabService, ErrorLevel } from "../../../services";

interface IReportViewerTabProps extends ICPaneContentProps<ReportViewerTabModel> {
}

export default function ReportViewerTab({ errors }: IReportViewerTabProps): React.JSX.Element {
    const reportViewerTabService = useService<IReportViewerTabService>(IReportViewerTabService);
    const hasErrors = !!errors?.some(error => error.errorLevel === ErrorLevel.error);

    return (
        <CPage>
            <CPageHeader title="Report Viewer" subtitle="A read-only rendering of the current report." borderVisibility="visible" />
            <CPageContent>
                {hasErrors ? (
                    errors!.map((error, index) => (
                        <CAlert key={index} type="danger">{error.message}</CAlert>
                    ))
                ) : (
                    <S438CitationForm form={reportViewerTabService.model.form} />
                )}
            </CPageContent>
        </CPage>
    );
}