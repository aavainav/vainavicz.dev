import React, { useEffect, useState } from "react";

import { CCard } from "@common/ui/dist/components/card";
import { CGrid } from "@common/ui/dist/components/grid";
import { ICPaneContentProps } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { IReport } from "../../../models";
import { useService } from "@common/react";

import { IReportService } from "../../../services";

interface ISouthCarolinaTabProps extends ICPaneContentProps<IReport> {
}

export default function SouthCarolinaTab({ report }: ISouthCarolinaTabProps): React.JSX.Element {
    const reportService = useService<IReportService>(IReportService);

    const [reportStatus, setReportStatus] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        const getReportStatus = async () => {
            try {
                setIsLoading(true);
                const response = await reportService.getReportHistory(reportId);

                if (!response.success && response.error) {
                    setErrorMessage(response.error);
                    setHasError(true);

                    return;
                }

                if (response.result) setReportHistory(response.result);

            } catch (error) {
                setErrorMessage(String(error));
            } finally {
                setIsLoading(false);
            }
        };

        getReportStatus();
    }, [report]);

    return (
        <CPage>
            <CPageHeader title="South Carolina" subtitle="This tab is for South Carolina related report information." borderVisibility="visible" />
            <CPageContent>
                <CCard>
                    <CCard.Header>
                        <h5 className="m-0">Status</h5>
                    </CCard.Header>
                    <CCard.Body>
                        <CGrid>
                            <CGrid.Row>
                                <CGrid.Column><h6>Current Status: </h6><small>{report.authorUser.id}</small></CGrid.Column>
                                <CGrid.Column></CGrid.Column>
                                <CGrid.Column></CGrid.Column>
                            </CGrid.Row>
                        </CGrid>
                    </CCard.Body>
                </CCard>
            </CPageContent>
        </CPage>
    );
}