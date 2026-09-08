import React from "react";
import { useService } from "@common/react";
import { INavigationService } from "@support/workbench";

import { CButton } from "@common/ui/dist/components/button";
import { CCard } from "@common/ui/dist/components/card";

import { IDataEntryForm } from "../../models";

interface IDataEntryFormPreviewProps {
    readonly form: IDataEntryForm;
}

export const DataEntryFormPreview = ({ form }: IDataEntryFormPreviewProps): React.JSX.Element => {
    const navigationService = useService<INavigationService>(INavigationService);

    return (
        <CCard>
            <CCard.Header>
                <h6>{form.title}</h6>
            </CCard.Header>
            <CCard.Body>
                <span>Version: </span><small className="fw-bold text-secondary">{form.version}</small><br />
                {form.catalogItem ? (
                    <>
                        <span>Form: </span><small className="fw-bold text-secondary">{`${form.catalogItem.name} (v${form.catalogItem.version})`}</small>
                    </>
                ) : (
                    // the configuration is still listed rather than dropped, so a form the catalog is missing shows
                    // as a visible gap instead of an absent row
                    <small className="fst-italic text-secondary">No data entry form is available for this configuration.</small>
                )}
            </CCard.Body>
            <CCard.Footer>
                <CButton
                    id={`data-entry-form-preview__button-${form.formConfigurationId}`}
                    type="button"
                    variant="outline-primary"
                    disabled={!form.catalogItem}
                    onClick={() => navigationService.navigateTo(`/data-entry/${form.formConfigurationId}`)}>
                    Enter Data
                </CButton>
            </CCard.Footer>
        </CCard>
    );
}
