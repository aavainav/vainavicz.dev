import React from "react";

import { useService } from "@common/react";

import { CContainer } from "@common/ui/dist/components/container";
import { CNavTab } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { IFormConfiguration } from "../../models";
import { FormConfigurationType } from "../../schemas";
import { IFormConfigurationService } from "../../services";

interface IFormConfigurationDetailsProps {
    /** The current configuration details to display. */
    readonly configuration: IFormConfiguration<FormConfigurationType>;
}

/** Defines the form configuration details component. */
export const FormConfigurationDetails = ({ configuration }: IFormConfigurationDetailsProps): React.JSX.Element => {
    const formConfigurationService = useService<IFormConfigurationService>(IFormConfigurationService);

    return (
        <CContainer>
            <CPage>
                <CPageHeader title={configuration.title} subtitle={configuration.description}>

                </CPageHeader>
                <CPageContent>
                    <CNavTab 
                        id="configuration-nav-tabs"
                        defaultTab={formConfigurationService.getConfigurationTabs()[0]?.tab.name ?? ""}
                        pairs={formConfigurationService.getConfigurationTabs()}
                        style="tabs"
                    />
                </CPageContent>
            </CPage>
        </CContainer>
    );
}