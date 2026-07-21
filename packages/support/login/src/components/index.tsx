import React from "react";

import { CContainer } from "@common/ui/dist/components/container";
import { CForm } from "@common/ui/dist/components/form";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { CGrid } from "@common/ui/dist/components/grid";

/* interface ILoginProps {
    readonly title?: string;
    readonly subtitle?: string;
    readonly currentReport: ReportModel;
} */

/** Defines the login component. */
export default function Login(): React.JSX.Element {
    return (
        <CContainer fill>
            <CGrid>
                <CGrid.Row>
                    <CGrid.Column />
                    <CGrid.Column>
                        <CForm>
                            <CFormInput id="username" label="Username" />
                            <CFormInput id="password" label="Password" />
                        </CForm>
                    </CGrid.Column>
                </CGrid.Row>
            </CGrid>
        </CContainer>
    );
}