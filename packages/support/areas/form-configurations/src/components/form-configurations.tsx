import React from "react";
import { useService } from "@common/react";

import { CAsyncLoader } from "@common/ui/dist/components/async-loader";
import { CContainer } from "@common/ui/dist/components/container";
import { CGrid } from "@common/ui/dist/components/grid";
import { CPage } from "@common/ui/dist/components/page";
import { CPageContent } from "@common/ui/dist/components/page/page-content";
import { CPageHeader } from "@common/ui/dist/components/page/page-header";

import { FormConfigurationPreview } from "./configuration";
import { IFormConfiguration } from "../models";
import { IFormConfigurationService } from "../services";

/** Defines the component that displays a collection of form configurations for the logged in user. */
export default function FormConfigurations(): React.JSX.Element {
    const formConfigurationService = useService<IFormConfigurationService>(IFormConfigurationService);

    return (
        <CContainer>
            <CPage>
                <CPageHeader title="Form Configurations" subtitle="View or modify the following form configurations."></CPageHeader>
                <CPageContent>
                    <CGrid>
                        <CGrid.Row>
                            <CAsyncLoader op={() => formConfigurationService.getConfigurations()}>
                                {(configurations: Array<IFormConfiguration<any>>) => (
                                    <>
                                        {configurations && configurations.length > 1 ? (
                                            configurations.map((configuration, index) => {
                                                return (
                                                    <CGrid.Column key={index}>
                                                        <FormConfigurationPreview configuration={configuration} />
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
        </CContainer>
    );
}