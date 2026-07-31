import React, { useState } from "react";

import { CButton } from "@common/ui/dist/components/button";
import { CContainer } from "@common/ui/dist/components/container";
import { CForm } from "@common/ui/dist/components/form";
import { CFormControl } from "@common/ui/dist/components/form-control";
import { CFormFieldGroup } from "@common/ui/dist/components/form-field-group";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { CSpinner } from "@common/ui/dist/components/spinner";

import { SearchModel } from "../../models/search";

interface IReportSearchProps {
    /** The search handler that will return an array of results. */
    readonly onSearch: (reportIdentifier: string) => Promise<void>;
}

/** Defines the report search component. */
export default function ReportSearch({ onSearch }: IReportSearchProps): React.JSX.Element {
    const [model, setModel] = useState<SearchModel>(SearchModel.create());
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const onSubmit = async (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();

        const validatedModel = model.copy();
        if (!validatedModel.validate()) {
            setModel(validatedModel);
            return;
        }

        setIsLoading(true);
        await onSearch(model.reportIdentifier);

        setIsLoading(false);
    };

    return (
        <CContainer id="report-search__container" type="fluid" fill>
            <CForm>
                <CFormControl label="Report Identifier" labelFor="report-search__identifier" feedback={model.errors.reportIdentifier} description="Enter report # to find a report." required>
                    <CFormInput 
                        id="report-search__identifier" 
                        invalid={model.hasError("reportIdentifier")}
                        value={model.reportIdentifier} 
                        onChange={(newValue) => setModel(prev => prev.copy({ reportIdentifier: newValue }))} 
                    />
                </CFormControl>
                <CFormFieldGroup label="Location">
                    <CFormControl labelFor="report-search__street-address" feedback={model.errors.streetAddress} description="Street Address">
                        <CFormInput 
                            id="report-search__street-address" 
                            invalid={model.hasError("streetAddress")}
                            value={model.streetAddress} 
                            onChange={(newValue) => setModel(prev => prev.copy({ streetAddress: newValue }))} 
                        />
                    </CFormControl>
                    <CFormControl labelFor="report-search__city" feedback={model.errors.city} description="City">
                        <CFormInput 
                            id="report-search__city" 
                            invalid={model.hasError("city")}
                            value={model.city} 
                            onChange={(newValue) => setModel(prev => prev.copy({ city: newValue }))} 
                        />
                    </CFormControl>
                    <CFormControl labelFor="report-search__state" feedback={model.errors.state} description="State">
                        <CFormInput 
                            id="report-search__state"
                            invalid={model.hasError("state")}
                            value={model.state} 
                            onChange={(newValue) => setModel(prev => prev.copy({ state: newValue }))} 
                        />
                    </CFormControl>
                    <CFormControl labelFor="report-search__zipCode" feedback={model.errors.zipCode} description="Zip Code">
                        <CFormInput 
                            id="report-search__zip-code" 
                            invalid={model.hasError("zipCode")}
                            value={model.zipCode} 
                            onChange={(newValue) => setModel(prev => prev.copy({ zipCode: newValue }))} 
                        />
                    </CFormControl>
                </CFormFieldGroup>
                <CButton 
                    id="report-search__submit"
                    disabled={isLoading}
                    type="submit"
                    variant="outline-secondary"
                    onClick={onSubmit}
                    block
                >
                    Search
                    {isLoading && <CSpinner variant="secondary" size="sm" />}
                </CButton>
            </CForm>
        </CContainer>
    );
}