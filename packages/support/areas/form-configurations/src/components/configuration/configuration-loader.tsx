import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import * as zod from "zod";

import { useService } from "@common/react";

import { CAlert } from "@common/ui/dist/components/alert";
import { CSpinner } from "@common/ui/dist/components/spinner";

import { IFormConfigurationService } from "../../services";
import { IFormConfiguration } from "../../models";
import { FormConfigurationType } from "../../schemas";
import { FormConfigurationDetails } from "./configuration-details";

type IFormConfigurationLoaderParams = {
    /** The form configuration id part of the url. */
    readonly formConfigurationId: string;
}

const formConfigurationLoaderParamsSchema = zod.object({
    // Coerce or refine the string into a positive integer
    formConfigurationId: zod.string().regex(/^\d+$/, "Must be a number").transform(Number),
});

export const FormConfigurationLoader = (): React.JSX.Element => {
    const { formConfigurationId } = useParams<IFormConfigurationLoaderParams>();
    const parseResult = formConfigurationLoaderParamsSchema.safeParse({ formConfigurationId: formConfigurationId });

    if (!formConfigurationId || !parseResult.success) {
        return (
            <CAlert type="danger">
                The configuration id must present and be a valid number.
            </CAlert>
        );
    }

    const formConfigurationService = useService<IFormConfigurationService>(IFormConfigurationService);

    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [formConfiguration, setFormConfiguration] = useState<IFormConfiguration<FormConfigurationType> | undefined>(undefined);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        let isMounted = true;

        const loadReport = async () => {
            setIsLoading(true);
            setErrorMessage(null);

            try {
                if (isMounted) {
                    const response = await formConfigurationService.getConfiguration<FormConfigurationType>(parseResult.data.formConfigurationId);
                    
                    setFormConfiguration(response);
                }
            } catch (error) {
                if (isMounted) {
                    setErrorMessage(`There was an issue preparing the tab models: ${error}`);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        loadReport();

        return () => {
            isMounted = false;
        };
    }, [formConfigurationId]);

    if (errorMessage) {
        return (<CAlert type="danger">{errorMessage}</CAlert>);
    }

    if (isLoading) {
        return (
            <div className="d-flex border p-4 justify-content-center">
                <CSpinner /><span className="d-flex align-items-center text-muted fst-italic ms-2">Preparing configuration data...</span>
            </div>
        );
    }

    if (!formConfiguration) {
        return (<CAlert type="danger">{`No form configuration was found for configuration id: ${formConfigurationId}`}</CAlert>);
    }

    return (<FormConfigurationDetails configuration={formConfiguration} />);
}