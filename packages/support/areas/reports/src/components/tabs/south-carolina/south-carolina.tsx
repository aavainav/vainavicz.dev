import React, { useState } from "react";
import { useService } from "@common/react";

import { CButton } from "@common/ui/dist/components/button";
import { CCard } from "@common/ui/dist/components/card";
import { CDropdownList } from "@common/ui/dist/components/dropdown-list";
import { CFormControl } from "@common/ui/dist/components/form-control";
import { CGrid } from "@common/ui/dist/components/grid";
import { ICPaneContentProps } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { SouthCarolinaTabModel } from "../../../models";
import { ISouthCarolinaTabService } from "../../../services/tabs";

interface ISouthCarolinaTabProps extends ICPaneContentProps<SouthCarolinaTabModel> {
}

export default function SouthCarolinaTab({ model }: ISouthCarolinaTabProps): React.JSX.Element {
    const [currentModel, setCurrentModel] = useState<SouthCarolinaTabModel>(model);
    const southCarolinaTabService = useService<ISouthCarolinaTabService>(ISouthCarolinaTabService);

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
                                        <CDropdownList
                                            id="south-carolina-status__dropdown-list"
                                            invalid={currentModel.hasError("status")}
                                            items={southCarolinaTabService.getReportStatuses}
                                            selectedValue={{ name: "", value: "" }}
                                            sort
                                            onSelect={(newValue) => setCurrentModel(prev => prev.copy({ status: southCarolinaTabService.toReportStatus(newValue.value) }))}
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