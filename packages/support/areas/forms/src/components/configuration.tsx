import React from "react";

import { CCard } from "@common/ui/dist/components/card";

import { IFormConfiguration } from "../models";
import { FormConfiguration as FormConfigurationType } from "../schemas";

interface IFormConfigurationProps {
    configuration: IFormConfiguration<FormConfigurationType>;
}

export const FormConfiguration = ({ configuration }: IFormConfigurationProps): React.JSX.Element => {
    return (
        <CCard>
            <CCard.Header>
                <h6>{configuration.title}</h6>
            </CCard.Header>
            <CCard.Body>

            </CCard.Body>
            <CCard.Footer>

            </CCard.Footer>
        </CCard>
    );
}