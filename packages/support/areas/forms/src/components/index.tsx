import React from "react";
import { useService } from "@common/react";

import { CAsyncLoader } from "@common/ui/dist/components/async-loader";
import { CGrid } from "@common/ui/dist/components/grid";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { FormConfiguration } from "./configuration";
import { FormConfiguration as FormConfigurationType } from "../schemas";
import { IFormConfigurationService } from "../services";

export default function FormsOverview(): React.JSX.Element {
    const formConfigurationService = useService<IFormConfigurationService>(IFormConfigurationService);

    return (
        <CPage>
            <CPageHeader title="Form" subtitle="Form" />
            <CPageContent>
                <CGrid>
                    <CGrid.Row>
                        <CAsyncLoader op={() => formConfigurationService.getConfigurations()}>
                            {(configurations: Array<FormConfigurationType>) => (
                                <>
                                    {configurations && configurations.length > 1 ? (
                                        configurations.map((configuration, index) => {
                                            return (
                                                <CGrid.Column>
                                                    <FormConfiguration key={index} configuration={configuration} />
                                                </CGrid.Column>
                                            );
                                        })
                                    ) : (
                                        <div>No configurations were found.</div>
                                    )}
                                </>
                            )}
                        </CAsyncLoader>
                    </CGrid.Row>
                </CGrid>
            </CPageContent>
        </CPage>
    );
}