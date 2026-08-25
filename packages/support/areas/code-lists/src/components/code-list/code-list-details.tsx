import React, { useState } from "react";
import { toValidateResult, useEditableForm } from "@support/workbench";

import { CAlert } from "@common/ui/dist/components/alert";
import { CButton } from "@common/ui/dist/components/button";
import { CContainer } from "@common/ui/dist/components/container";
//import { CFormControl } from "@common/ui/dist/components/form-control";
//import { CFormInput } from "@common/ui/dist/components/form-input";
import { CGrid } from "@common/ui/dist/components/grid";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";
import { CSpinner } from "@common/ui/dist/components/spinner";

import { CodeListModel } from "../../models";
//import { ICodeListService } from "../../services";

interface ICodeListDetailsProps {
    readonly codeList: CodeListModel;
}

/** Defines the code list component for viewing and modifying code list details. */
export const CodeListDetails = ({ codeList }: ICodeListDetailsProps): React.JSX.Element => {
    //const codeListService = useService<ICodeListService>(ICodeListService);

    const [currentError] = useState<string>("");
    const [savedSuccessfully] = useState<boolean>(false);

    const { form: codeListForm, data: currentModel } = useEditableForm<CodeListModel, boolean>(() => ({
        data: codeList,
        disableAutoDispose: true,
        validate: (data) => toValidateResult(data.validate()),
        save: async (data) => {
            /* if (!result) {
                setCurrentError("There was an issue saving the user details. Try again later.");
                setSavedSuccessfully(false);
                return result;
            }

            userService.setUser(data);
            setSavedSuccessfully(true); */
            return true;
        }
    }));

    if (!codeListForm || !currentModel) {
        return (<div>loading</div>);
    }

    return (
        <CContainer>
            <CPage>
                <CPageHeader title="Code List" subtitle="Create or edit a code list." borderVisibility="visible">
                    <CButton 
                        id="page-header-users-new__button" 
                        disabled={currentModel.isNew() || codeListForm.isSaving}
                        type="button" 
                        variant="secondary" 
                        onClick={() => codeListForm.saveChanges()}
                    >
                        Save
                        {codeListForm.isSaving && <CSpinner variant="secondary" size="sm" />}
                    </CButton>
                    <CButton 
                        id="page-header-users-cancel__button" 
                        disabled={currentModel.isNew() || codeListForm.isSaving}
                        type="button" 
                        variant="outline-secondary" 
                        onClick={() => codeListForm.close("/users", /*discardChanges */ true)}
                    >
                        Cancel
                    </CButton>
                </CPageHeader>
                <CPageContent>
                    <CGrid>
                        {!savedSuccessfully && currentError.length > 0 && (
                            <CGrid.Row>
                                <CAlert type="danger" dismissible>{currentError}</CAlert>
                            </CGrid.Row>
                        )}
                        {savedSuccessfully && (
                            <CGrid.Row>
                                <CAlert type="success" dismissible>The user has been successfully saved.</CAlert>
                            </CGrid.Row>
                        )}
                    </CGrid>
                </CPageContent>
            </CPage>
        </CContainer>
    );
}