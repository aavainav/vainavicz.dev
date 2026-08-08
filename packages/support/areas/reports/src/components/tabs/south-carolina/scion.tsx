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

import Errors from "../common/errors";

import { ScionTabModel } from "../../../models";
import { COffCanvasContext } from "@common/ui/dist/components/off-canvas";

interface IScionTabProps extends ICPaneContentProps<ScionTabModel> {
}

export default function ScionTab({ success, model, errors }: IScionTabProps): React.JSX.Element {
    const [showErrors, setShowErrors] = useState<boolean>(false);

    const toggleErrors = (): void => setShowErrors(!showErrors);
    const hideErrors = (): void => setShowErrors(false);

    return (
        <CPage>
            {errors && errors.length > 0 && 
                <COffCanvasContext.Provider value={{ showOffCanvas: showErrors, hideOffCanvas: hideErrors }}>
                    <Errors errors={errors} />
                </COffCanvasContext.Provider>
            }
            
            <CPageHeader title="Scion" subtitle="This tab is for Scion related report information.">
                {errors && errors.length > 0 && 
                    <CTooltip text="View error(s)">
                        <CButton id="page-header-errors__button" type="button" variant="outline-danger" onClick={toggleErrors}>
                            <CIcon icon="exclamation-circle-fill" size="sm" />
                        </CButton>
                    </CTooltip>
                }
            </CPageHeader>
            <CPageContent>
                {!success && errors && errors.length > 0 ? (
                    // TODO: move into a shared component?
                    <div className="d-flex border p-4 justify-content-center">
                        <span className="d-flex align-items-center text-muted fst-italic">
                            <span className="me-4 text-danger"><CIcon icon="exclamation-circle-fill" size="lg" /></span>
                            There was an issue in preparing the SCION tab data.
                        </span>
                    </div>
                ) : (
                    <CCard>
                        <CCard.Header>
                            <h5 className="m-0">Data</h5>
                        </CCard.Header>
                        <CCard.Body>
                            <CGrid>
                                <CGrid.Row>
                                    <CGrid.Column><small className="fw-bold text-secondary">{JSON.stringify(model.data)}</small></CGrid.Column>
                                </CGrid.Row>
                            </CGrid>
                        </CCard.Body>
                    </CCard>
                )}
            </CPageContent>
        </CPage>
    );
}