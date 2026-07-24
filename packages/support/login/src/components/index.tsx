import React, { useState } from "react";

import { CButton } from "@common/ui/dist/components/button";
import { CContainer } from "@common/ui/dist/components/container";
import { CForm } from "@common/ui/dist/components/form";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { CGrid } from "@common/ui/dist/components/grid";

import { LoginModel } from "../models";

/** Defines the login component. */
export default function Login(): React.JSX.Element {
    const [model, setModel] = useState<LoginModel>(LoginModel.create());

    const onSubmit = (): void => {
        model.validate();
        console.log(model.errors);
    }

    return (
        <CGrid>
            <CGrid.Row>
                <CGrid.Column />
                <CGrid.Column>
                    <CContainer backgroundColor="white" orientation="vertical" padding={[4, 4, 4, 4]}>
                        <h2>Sign In</h2>
                        <hr />
                        <CForm>
                            <CFormInput id="agency" label="Agency ORI" value={model.agency} onChange={(newValue) => setModel(prev => prev.copy({ agency: newValue }))} />
                            <CFormInput id="username" label="Username" value={model.username} onChange={(newValue) => setModel(prev => prev.copy({ username: newValue }))} />
                            <CFormInput id="password" label="Password" value={model.password} onChange={(newValue) => setModel(prev => prev.copy({ password: newValue }))} />
                            <CButton
                                id="login"
                                type="submit"
                                variant="outline-secondary"
                                onClick={onSubmit}
                                block
                            >
                                Sign In
                            </CButton>
                        </CForm>
                    </CContainer>
                </CGrid.Column>
            </CGrid.Row>
        </CGrid>
    );
}