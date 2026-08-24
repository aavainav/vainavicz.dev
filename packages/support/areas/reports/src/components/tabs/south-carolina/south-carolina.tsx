import React, { useEffect, useState, useSyncExternalStore } from "react";

import { ReportStatus } from "@api/scutties";
import { useService } from "@common/react";

import { CAlert } from "@common/ui/dist/components/alert";
import { CButton } from "@common/ui/dist/components/button";
import { CCard } from "@common/ui/dist/components/card";
import { INameValue, CDropdownList } from "@common/ui/dist/components/dropdown-list";
import { CFormControl } from "@common/ui/dist/components/form-control";
import { CGrid } from "@common/ui/dist/components/grid";
import { ICPaneContentProps } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";
import { CSpinner } from "@common/ui/dist/components/spinner";

import { IEditableFormSnapshot, IEditableSaveForm, IFormService, toValidateResult } from "@support/workbench";

import { SouthCarolinaTabModel } from "../../../models";
import { INavTabService, ISouthCarolinaTabService, ITabError, ErrorLevel } from "../../../services";

interface ISouthCarolinaTabProps extends ICPaneContentProps<SouthCarolinaTabModel> {
}

export default function SouthCarolinaTab({ errors }: ISouthCarolinaTabProps): React.JSX.Element {
    const formService = useService<IFormService>(IFormService);
    const navTabService = useService<INavTabService>(INavTabService);
    const southCarolinaTabService = useService<ISouthCarolinaTabService>(ISouthCarolinaTabService);

    const model = southCarolinaTabService.model;

    const [currentErrors, setCurrentErrors] = useState<Array<ITabError>>(() => {
        const initialErrors = errors ?? [];

        if (model.status === ReportStatus.delivered) {
            initialErrors.push({
                title: "Error",
                message: "Report is in the DELIVERED status and cannot have their status updated.",
                errorLevel: ErrorLevel.error
            });
        }

        return initialErrors;
    });

    const [currentStatus, setCurrentStatus] = useState<ReportStatus>(model.status);
    const [savedSuccessfully, setSavedSuccessfully] = useState<boolean>(false);

    const [selectedStatus, setSelectedStatus] = useState<INameValue<ReportStatus>>({ name: model.status, value: model.status });

    const [editableForm] = useState<IEditableSaveForm<SouthCarolinaTabModel, any>>(() => formService.createEditableForm({
        data: model,
        validate: (data) => toValidateResult(data.validate()),
        save: async (data) => {
            const snapshot = data.getSnapshot();
            const response = await southCarolinaTabService.updateReportStatus(navTabService.report.uniqueIdentifier, snapshot.status);

            if (!response.success && response.errors) {
                setCurrentErrors(response.errors.map((error) => {
                    return {
                        title: "Error",
                        message: error,
                        errorLevel: ErrorLevel.error
                    }
                }));
            }

            setCurrentStatus(snapshot.status);
            southCarolinaTabService.setModel(data);
            setSavedSuccessfully(true);
            return response.success;
        }
    }));

    const currentModel = useSyncExternalStore<IEditableFormSnapshot<SouthCarolinaTabModel>>(editableForm.subscribe, editableForm.getSnapshot);

    useEffect(() => {
        return () => editableForm.dispose();
    }, [editableForm]);

    const hasErrors = currentErrors.length > 0 && currentErrors.some(error => error.errorLevel === ErrorLevel.error);

    const handleItemSelected = (selectedStatus: INameValue<ReportStatus>) => {
        setSelectedStatus(selectedStatus);

        editableForm.update({ status: selectedStatus.value });
    };

    return (
        <CPage>
            <CPageHeader title="South Carolina" subtitle="This tab is for South Carolina related report information." borderVisibility="visible">
                {!hasErrors && 
                    <>
                        <CButton 
                            id="page-header-save__button" 
                            disabled={currentModel.data.isNew() || editableForm.isSaving}
                            type="button" 
                            variant="secondary" 
                            onClick={() => editableForm.saveChanges()}
                        >
                            Save
                            {editableForm.isSaving && <CSpinner variant="secondary" size="sm" />}
                        </CButton>
                    </>
                }
            </CPageHeader>
            <CPageContent>
                {hasErrors ? (
                    currentErrors.map((error, index) => (
                        <CAlert key={index} type={error.errorLevel === ErrorLevel.error ? "danger" : "warning"}>
                            {error.message}
                        </CAlert>
                    ))
                ) : (
                    <div>
                        {savedSuccessfully && (
                            <CAlert type="success" dismissible>Report status has been successfully updated at SCUTTIES.</CAlert>
                        )}
                        <CCard>
                            <CCard.Header>
                                <h5 className="m-0">Court Status</h5>
                            </CCard.Header> 
                            <CCard.Body>
                                <CGrid>
                                    <CGrid.Row>
                                        <span className="fw-light text-secondary">Current Status</span>
                                        <span className="fw-bold text-secondary mb-2">{currentStatus}</span>
                                        <hr />
                                    </CGrid.Row>
                                    <CGrid.Row>
                                        <CGrid.Column>
                                            <CFormControl label="Update Status" labelFor="south-carolina-status__dropdown-list" feedback={currentModel.data.errors.status} required>
                                                <CDropdownList
                                                    id="south-carolina-status__dropdown-list"
                                                    invalid={currentModel.data.hasError("status")}
                                                    items={southCarolinaTabService.getReportStatuses}
                                                    selectedValue={selectedStatus}
                                                    sort
                                                    onSelect={handleItemSelected}
                                                />
                                            </CFormControl>
                                        </CGrid.Column>
                                    </CGrid.Row>
                                </CGrid>
                            </CCard.Body>
                        </CCard>
                    </div>
                )}
            </CPageContent>
        </CPage>
    );
}