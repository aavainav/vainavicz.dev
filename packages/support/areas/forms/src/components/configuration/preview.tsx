import React from "react";
import { useService } from "@common/react";
import { IModalService } from "@support/workbench";

import { CButton } from "@common/ui/dist/components/button";
import { CCard } from "@common/ui/dist/components/card";
import { CIcon } from "@common/ui/dist/components/icon";
import { CTooltip } from "@common/ui/dist/components/tooltip";

import { IFormConfiguration } from "../../models";
import { FormConfiguration as FormConfigurationType } from "../../schemas";

interface IFormConfigurationPreviewProps {
    configuration: IFormConfiguration<FormConfigurationType>;
}

export const FormConfigurationPreview = ({ configuration }: IFormConfigurationPreviewProps): React.JSX.Element => {
    const modalService = useService<IModalService>(IModalService);
    
    const showAgenciesModal = () => {
        modalService.showModal({
            title: "Agencies",
            content: "Agencies go here.",
            contentProps: { 
                "roleAgencies": configuration.roleAgencies,
                "roleNames": configuration.roleNames
            },
            actions: [
                {
                    title: "Close",
                    primary: false,
                    invoke: async () => ({ result: true })
                }
            ],
            persistent: false
        });
    };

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
                <CTooltip text="View Agencies">
                    <CButton id="page-header-indexed-db-data__button" type="button" variant="outline-primary" onClick={showAgenciesModal}>
                        <CIcon icon="database-fill-exclamation" size="sm" />
                    </CButton>
                </CTooltip> 
            </CCard.Footer>
        </CCard>
    );
}