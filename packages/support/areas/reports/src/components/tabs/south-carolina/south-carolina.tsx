import React, { useEffect, useState } from "react";
import { useService } from "@common/react";

import { CButton } from "@common/ui/dist/components/button";
import { CCard } from "@common/ui/dist/components/card";
import { CFormControl } from "@common/ui/dist/components/form-control";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { CGrid } from "@common/ui/dist/components/grid";
import { ICPaneContentProps } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { IReport, SouthCarolinaTabModel } from "../../../models";
import { ISouthCarolinaTabService } from "../../../services/tabs";

interface ISouthCarolinaTabProps extends ICPaneContentProps<IReport> {
}

export default function SouthCarolinaTab({ report }: ISouthCarolinaTabProps): React.JSX.Element {
    const [model, setModel] = useState<SouthCarolinaTabModel>(SouthCarolinaTabModel.create());
    const southCarolinaTabService = useService<ISouthCarolinaTabService>(ISouthCarolinaTabService);

    const [reportStatus, setReportStatus] = useState<string>("");
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [hasError, setHasError] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        const getReportStatus = async () => {
            try {
                setIsLoading(true);
                const response = await southCarolinaTabService.getReportStatus(report.uniqueIdentifier);

                if (!response.success && response.error) {
                    setErrorMessage(response.error);
                    setHasError(true);

                    return;
                }

                if (response.result) setReportStatus(response.result);

            } catch (error) {
                setErrorMessage(String(error));
            } finally {
                setIsLoading(false);
            }
        };

        getReportStatus();
    }, []);

    console.log(reportStatus);
    console.log(errorMessage);
    console.log(hasError);
    console.log(isLoading);

    return (
        <CPage>
            <CPageHeader title="South Carolina" subtitle="This tab is for South Carolina related report information." borderVisibility="visible">
                <CButton 
                    id="page-header-save__button" 
                    disabled={model.isNew()}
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
                                    <CFormControl label="Current Status" labelFor="status" feedback={model.errors.status} required>
                                        <CFormInput 
                                            id="status" 
                                            invalid={model.hasError("status")}
                                            value={model.status} 
                                            onChange={(newValue) => setModel(prev => prev.copy({ status: undefined }))} 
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