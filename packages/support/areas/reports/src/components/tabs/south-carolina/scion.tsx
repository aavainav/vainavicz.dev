import React, { useState } from "react";

import { CButton } from "@common/ui/dist/components/button";
import { CCard } from "@common/ui/dist/components/card";
import { CGrid } from "@common/ui/dist/components/grid";
import { CIcon } from "@common/ui/dist/components/icon";
import { ICPaneContentProps } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";
import { CTooltip } from "@common/ui/dist/components/tooltip";

import Errors from "./errors";

import { ScionTabModel } from "../../../models";
import { COffCanvasContext } from "@common/ui/dist/components/off-canvas";

interface IScionTabProps extends ICPaneContentProps<ScionTabModel> {
    readonly model: ScionTabModel
}


export default function ScionTab({ model }: IScionTabProps): React.JSX.Element {
    const [showErrors, setShowErrors] = useState<boolean>(false);

    const toggleErrors = (): void => setShowErrors(!showErrors);
    const hideErrors = (): void => setShowErrors(false);

    return (
        <CPage>
            <COffCanvasContext.Provider value={{ showOffCanvas: showErrors, hideOffCanvas: hideErrors }}>
                <Errors />
            </COffCanvasContext.Provider>
            <CPageHeader title="Scion" subtitle="This tab is for Scion related report information.">
                <CTooltip text="View error(s)">
                    <CButton id="page-header-errors__button" type="button" variant="danger" onClick={toggleErrors}>
                        <CIcon icon="exclamation-circle-fill" size="sm" />
                    </CButton>
                </CTooltip>
            </CPageHeader>
            <CPageContent>
                <CCard>
                    <CCard.Header>
                        <h5 className="m-0">Status</h5>
                    </CCard.Header>
                    <CCard.Body>
                        <CGrid>
                            <CGrid.Row>
                                <CGrid.Column><h6>Current Status: </h6><small></small></CGrid.Column>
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