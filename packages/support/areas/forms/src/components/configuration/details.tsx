import React from "react";
import { useService } from "@common/react";

import { CContainer } from "@common/ui/dist/components/container";
import { CNavTab } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";

import { IFormConfigurationService } from "../../services";

interface IFormConfigurationDetailsProps {
    readonly formConfigurationId: number;
}

export const FormConfigurationDetails = ({ formConfigurationId }: IFormConfigurationDetailsProps): React.JSX.Element => {
    const formConfigurationService = useService<IFormConfigurationService>(IFormConfigurationService);
    const configuration = formConfigurationService.getConfiguration(formConfigurationId);

    return (
        <CContainer>
            <CPage>
                <CPageContent>
                    <CNavTab 
                        id="reports-nav-tabs"
                        defaultTab={tabsWithProps[0]?.tab.name ?? ""}
                        pairs={tabsWithProps}
                        style="tabs"
                    />
                </CPageContent>
            </CPage>
        </CContainer>
    );
}