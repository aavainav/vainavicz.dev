import React from "react";
import { IReport } from "../../../models";

import { CButton } from "@common/ui/dist/components/button";
import { CCard } from "@common/ui/dist/components/card";
import { CFormControl } from "@common/ui/dist/components/form-control";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { CGrid } from "@common/ui/dist/components/grid";
import { ICPaneContentProps } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { SouthCarolinaTabModel } from "../../../models";

interface ISouthCarolinaTabProps extends ICPaneContentProps<SouthCarolinaTabModel> {
    readonly report?: IReport;
    readonly model?: SouthCarolinaTabModel;
}

export default function SouthCarolinaTab({ model }: ISouthCarolinaTabProps): React.JSX.Element {
    const currentModel = model ?? SouthCarolinaTabModel.create();

    return (
        <CPage>
            <CPageHeader title="South Carolina" subtitle="This tab is for South Carolina related report information." borderVisibility="visible">
                <CButton 
                    id="page-header-save__button" 
                    disabled={currentModel.isNew()}
                    type="button" 
                    variant="outline-primary" 
                    onClick={() => {}}
                >
                    Save
                </CButton>
                <CButton id="page-header-cancel__button" type="button" variant="outline-secondary" onClick={() => {}}>
                    Cancel
                </CButton>
            </CPageHeader>
            <CPageContent>
                <CCard>
                    <CCard.Header>
                        <h5 className="m-0">Court Status</h5>
                    </CCard.Header> 
                    <CCard.Body>
                        <CGrid>
                            <CGrid.Row>
                                <CGrid.Column>
                                    <CFormControl label="Current Status" labelFor="status" feedback={currentModel.errors.status} required>
                                        <CFormInput 
                                            id="status" 
                                            invalid={currentModel.hasError("status")}
                                            value={currentModel.status} 
                                            onChange={() => {}} 
                                        />
                                    </CFormControl>
                                </CGrid.Column>
                            </CGrid.Row>
                        </CGrid>
                    </CCard.Body>
                </CCard>
            </CPageContent>
        </CPage>
    );
}