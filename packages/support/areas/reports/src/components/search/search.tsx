import React, { useState } from "react";

import { CButton } from "@common/ui/dist/components/button";
import { CContainer } from "@common/ui/dist/components/container";
import { CForm } from "@common/ui/dist/components/form";
import { CFormControl } from "@common/ui/dist/components/form-control";
import { CFormFieldGroup } from "@common/ui/dist/components/form-field-group";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { CSpinner } from "@common/ui/dist/components/spinner";

import { SearchModel } from "../../models/search";
import { ISearchOptions } from "../../services";

interface IReportSearchProps {
    /** The search handler that will return an array of results. */
    readonly onSearch: (options: ISearchOptions) => Promise<void>;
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
        await onSearch({
            dateOfIncident: validatedModel.dateOfIncident,
            driverFirstName: validatedModel.driverFirstName,
            driverLastName: validatedModel.driverLastName,
            incidentStreet: validatedModel.incidentStreet,
            incidentCity: validatedModel.incidentCity,
            incidentCounty: validatedModel.incidentCounty,
            reportIdentifier: validatedModel.reportIdentifier,
        });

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
                <CFormFieldGroup label="Driver">
                    <CFormControl labelFor="report-search__driver-first-name" feedback={model.errors.driverFirstName} description="First Name">
                        <CFormInput 
                            id="report-search__driver-first-name" 
                            invalid={model.hasError("driverFirstName")}
                            value={model.driverFirstName} 
                            onChange={(newValue) => setModel(prev => prev.copy({ driverFirstName: newValue }))} 
                        />
                    </CFormControl>
                    <CFormControl labelFor="report-search__driver-last-name" feedback={model.errors.driverLastName} description="Last Name">
                        <CFormInput 
                            id="report-search__driver-last-name" 
                            invalid={model.hasError("driverLastName")}
                            value={model.driverLastName} 
                            onChange={(newValue) => setModel(prev => prev.copy({ driverLastName: newValue }))} 
                        />
                    </CFormControl>
                </CFormFieldGroup>
                <CFormFieldGroup label="Location">
                    <CFormControl labelFor="report-search__street-address" feedback={model.errors.incidentStreet} description="Street Address">
                        <CFormInput 
                            id="report-search__street-address" 
                            invalid={model.hasError("incidentStreet")}
                            value={model.incidentStreet} 
                            onChange={(newValue) => setModel(prev => prev.copy({ incidentStreet: newValue }))} 
                        />
                    </CFormControl>
                    <CFormControl labelFor="report-search__city" feedback={model.errors.incidentCity} description="City">
                        <CFormInput 
                            id="report-search__city" 
                            invalid={model.hasError("incidentCity")}
                            value={model.incidentCity} 
                            onChange={(newValue) => setModel(prev => prev.copy({ incidentCity: newValue }))} 
                        />
                    </CFormControl>
                    <CFormControl labelFor="report-search__county" feedback={model.errors.incidentCounty} description="County">
                        <CFormInput 
                            id="report-search__county"
                            invalid={model.hasError("incidentCounty")}
                            value={model.incidentCounty} 
                            onChange={(newValue) => setModel(prev => prev.copy({ incidentCounty: newValue }))} 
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