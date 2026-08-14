import React from "react";

import { CCard } from "@common/ui/dist/components/card";

import { FormConfiguration as FormConfigurationType } from "../schemas";

interface IFormConfigurationProps {
    configuration: FormConfigurationType;
}

export const FormConfiguration = ({ configuration }: IFormConfigurationProps): React.JSX.Element => {
    return (
        <CCard>
            <CCard.Header>
                <h2>{configuration.name}</h2>
                <subtitle></subtitle>
            </CCard.Header>
            <CCard.Body>

            </CCard.Body>
            <CCard.Footer>
                
            </CCard.Footer>
        </CCard>
    );
}