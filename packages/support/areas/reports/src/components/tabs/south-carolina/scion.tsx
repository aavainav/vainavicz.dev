import React from "react";

import { CCard } from "@common/ui/dist/components/card";
import { CGrid } from "@common/ui/dist/components/grid";
import { ICPaneContentProps } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { IReport, ScionTabModel } from "../../../models";

interface IScionTabProps extends ICPaneContentProps<ScionTabModel> {
    readonly report?: IReport;
}


export default function ScionTab({ report }: IScionTabProps): React.JSX.Element {
    const currentReport = report!;
    return (
        <CPage>
            <CPageHeader title="Scion" subtitle="This tab is for Scion related report information." />
            <CPageContent>
                <CCard>
                    <CCard.Header>
                        <h5 className="m-0">Status</h5>
                    </CCard.Header>
                    <CCard.Body>
                        <CGrid>
                            <CGrid.Row>
                                <CGrid.Column><h6>Current Status: </h6><small>{currentReport.authorUser.id}</small></CGrid.Column>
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