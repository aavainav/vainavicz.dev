import React, { useMemo, useState } from "react";
import { useService } from "@common/react";
import { INavigationService } from "@support/workbench";

import { CAlert } from "@common/ui/dist/components/alert";
import { CButton } from "@common/ui/dist/components/button";
import { CContainer } from "@common/ui/dist/components/container";
import { CDropdownList } from "@common/ui/dist/components/dropdown-list";
import { CForm } from "@common/ui/dist/components/form";
import { CFormControl } from "@common/ui/dist/components/form-control";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { CGrid } from "@common/ui/dist/components/grid";
import { CSpinner } from "@common/ui/dist/components/spinner";

import { LoginModel } from "../models";
import { ILoginService } from "../services";

/** Defines the login component. */
export const Login = (): React.JSX.Element => {
    const loginService = useService<ILoginService>(ILoginService);
    const navigationService = useService<INavigationService>(INavigationService);

    const [error, setError] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [model, setModel] = useState<LoginModel>(LoginModel.create());

    const agencyItems = useMemo(
        () => loginService.agencies.map(agency => ({ 
            title: agency.name, 
            subtitle: agency.ori, 
            value: { 
                name: agency.name, 
                value: agency.ori 
            } 
        })),
        [loginService.agencies]
    );

    const doLogin = async (): Promise<void> => {
        const validatedModel = model.copy();
        if (!validatedModel.validate()) {
            setModel(validatedModel);
            return;
        }
        
        setIsLoading(true);

        const response = await loginService.login({ agencyOri: model.agency.value, username: model.username, password: model.password });

        if (!response.success && response.error) {
            setError(response.error);
        } else {
            navigationService.navigateTo("/");
        }

        setIsLoading(false);
    };

    return (
        <CGrid type="fluid" fill>
            <CGrid.Row fill>
                <CGrid.Column fill>
                    <CContainer backgroundColor="white" backgroundRounded={false} fill>
                        <div className="d-flex justify-content-center align-items-center h-100">
                            <div id="login" className="p-4">
                                <h2>Log In</h2>
                                <small>Welcome back! Please enter your details below.</small>
                                <hr />
                                {error && <CAlert type="danger">{error}</CAlert>}
                                <CForm>
                                    <CFormControl label="Agency ORI" labelFor="agency" feedback={model.errors.agency} description="Select an agency from the dropdown" required>
                                        <CDropdownList
                                            id="agency"
                                            invalid={model.hasError("agency")}
                                            items={agencyItems}
                                            searchable
                                            selectedValue={model.agency}
                                            sort
                                            onSelect={(newValue) => setModel(prev => prev.copy({ agency: { name: newValue.name, value: newValue.value } }))}
                                        />
                                    </CFormControl>
                                    <CFormControl label="Username" labelFor="username" feedback={model.errors.username} required>
                                        <CFormInput 
                                            id="username" 
                                            invalid={model.hasError("username")}
                                            value={model.username} 
                                            onChange={(newValue) => setModel(prev => prev.copy({ username: newValue }))} 
                                        />
                                    </CFormControl>
                                    <CFormControl label="Password" labelFor="password" feedback={model.errors.password} required>
                                        <CFormInput 
                                            id="password" 
                                            invalid={model.hasError("password")}
                                            autocomplete="current-password" 
                                            type="password" 
                                            value={model.password} 
                                            onChange={(newValue) => setModel(prev => prev.copy({ password: newValue }))} 
                                        />
                                    </CFormControl>
                                    <div className="mt-4">
                                        <CButton
                                            id="login-button"
                                            type="submit"
                                            variant="outline-secondary"
                                            disabled={isLoading}
                                            onClick={(event) => { event.preventDefault(); doLogin(); }}
                                            onKeyDown={(event) => { 
                                                event.preventDefault(); if (event.key === "Enter") doLogin(); 
                                            }}
                                            block
                                        >
                                            {isLoading ? "Signing in..." : "Sign In"} 
                                            {isLoading && <span className="ms-2"><CSpinner size="sm" /></span>}
                                        </CButton>
                                    </div>
                                </CForm>
                            </div>
                        </div>
                    </CContainer>
                </CGrid.Column>
                <CGrid.Column />
            </CGrid.Row>
        </CGrid>
    );
}