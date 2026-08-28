import React from "react";
import { useService } from "@common/react";
import { INavigationService } from "@support/workbench";

import { CButton } from "@common/ui/dist/components/button";
import { CCard } from "@common/ui/dist/components/card";

import { IFormConfiguration } from "../../models";
import { FormConfigurationType } from "../../schemas";

interface IFormConfigurationPreviewProps {
    configuration: IFormConfiguration<FormConfigurationType>;
}

export const FormConfigurationPreview = ({ configuration }: IFormConfigurationPreviewProps): React.JSX.Element => {
    const navigationService = useService<INavigationService>(INavigationService);

    return (
        <CCard>
            <CCard.Header>
                <h6>{configuration.title}</h6>
            </CCard.Header>
            <CCard.Body>
                <span>Version: </span><small className="fw-bold text-secondary">{`${configuration.majorVersion}.${configuration.minorVersion}`}</small><br />
                <span>Published?: </span><small className="fw-bold text-secondary">{`${configuration.isPublished ? "Yes" : "No"}`}</small><br />
                <span>Number of Agencies Assigned: </span><small className="fw-bold text-secondary">{`${configuration.roleAgencies.length}`}</small>
            </CCard.Body>
            <CCard.Footer>
                <CButton id="page-header-indexed-db-data__button" type="button" variant="outline-primary" onClick={() => navigationService.navigateTo(`/form/configuration/${configuration.id}`)}>
                    View
                </CButton>
            </CCard.Footer>
        </CCard>
    );
}