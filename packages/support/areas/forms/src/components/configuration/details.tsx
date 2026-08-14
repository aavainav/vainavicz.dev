import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import * as zod from "zod";

import { useService } from "@common/react";

import { CContainer } from "@common/ui/dist/components/container";
import { CNavTab } from "@common/ui/dist/components/nav-tab";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { IFormConfiguration } from "../../models";
import { FormConfigurationType } from "../../schemas";
import { IFormConfigurationService } from "../../services";

const FormConfigurationDetailsParamsSchema = zod.object({
    // Coerce or refine the string into a positive integer
    formConfigurationId: zod.string().regex(/^\d+$/, "Must be a number").transform(Number),
});

export const FormConfigurationDetails = (): React.JSX.Element => {
    const rawParams = useParams();
    const result = FormConfigurationDetailsParamsSchema.safeParse(rawParams);

    if (!result.success) {
        return <div>Invalid ID</div>;
    }

    const { formConfigurationId } = result.data;

    const formConfigurationService = useService<IFormConfigurationService>(IFormConfigurationService);
    const [configuration, setConfiguration] = useState<IFormConfiguration<FormConfigurationType> | undefined>(undefined);

    useEffect(() => {
        const configuration = await formConfigurationService.getConfiguration(formConfigurationId);
    }, [formConfigurationId]);

    return (
        <CContainer>
            <CPage>
                <CPageHeader title={configuration.title}>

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