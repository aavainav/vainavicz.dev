import React, { useEffect, useState, useSyncExternalStore } from "react";
import { useService } from "@common/react";

import { CButton } from "@common/ui/dist/components/button";
import { CContainer } from "@common/ui/dist/components/container";
import { CForm } from "@common/ui/dist/components/form";
import { CFormControl } from "@common/ui/dist/components/form-control";
import { CFormFieldGroup } from "@common/ui/dist/components/form-field-group";
import { CFormInput } from "@common/ui/dist/components/form-input";
import { CSpinner } from "@common/ui/dist/components/spinner";

import { IEditableForm, IFormService } from "@support/workbench";

import { SearchModel } from "../../models/search";
import { ISearchOptions } from "../../services";

interface IReportSearchProps {
    /** The search handler that will return an array of results. */
    readonly onSearch: (options: ISearchOptions) => Promise<void>;
}

/** Defines the report search component. */
export default function ReportSearch({ onSearch }: IReportSearchProps): React.JSX.Element {
    const formService = useService<IFormService>(IFormService);

    const [isLoading, setIsLoading] = useState<boolean>(false);

    const [editableForm] = useState<IEditableForm<SearchModel, any>>(() => formService.createEditableForm({
        data: SearchModel.create(),
        validate: (data) => { return data.validate() },
        save: async (data) => {
            const snapshot = data.getSnapshot();
            setIsLoading(true);

            await onSearch({
                dateOfIncident: snapshot.dateOfIncident,
                driverFirstName: snapshot.driverFirstName,
                driverLastName: snapshot.driverLastName,
                incidentStreet: snapshot.incidentStreet,
                incidentCity: snapshot.incidentCity,
                incidentCounty: snapshot.incidentCounty,
                reportIdentifier: snapshot.reportIdentifier,
            });

            return true;
        }
    }));

    const currentModel = useSyncExternalStore<SearchModel>(editableForm.subscribe, editableForm.getSnapshot);

    useEffect(() => {
        return () => editableForm.dispose();
    }, [editableForm]);

    const onSubmit = async (event: React.MouseEvent<HTMLButtonElement>) => {
        
    };

    return (
        <CContainer id="report-search__container" type="fluid" fill>
            <CForm>
                <CFormControl label="Report Identifier" labelFor="report-search__identifier" feedback={currentModel.errors.reportIdentifier} description="Enter report # to find a report." required>
                    <CFormInput 
                        id="report-search__identifier" 
                        invalid={currentModel.hasError("reportIdentifier")}
                        value={currentModel.reportIdentifier} 
                        onChange={(newValue) => editableForm.update({ reportIdentifier: newValue })} 
                    />
                </CFormControl>
                <CFormFieldGroup label="Driver">
                    <CFormControl labelFor="report-search__driver-first-name" feedback={currentModel.errors.driverFirstName} description="First Name">
                        <CFormInput 
                            id="report-search__driver-first-name" 
                            invalid={currentModel.hasError("driverFirstName")}
                            value={currentModel.driverFirstName} 
                            onChange={(newValue) => editableForm.update({ driverFirstName: newValue })} 
                        />
                    </CFormControl>
                    <CFormControl labelFor="report-search__driver-last-name" feedback={currentModel.errors.driverLastName} description="Last Name">
                        <CFormInput 
                            id="report-search__driver-last-name" 
                            invalid={currentModel.hasError("driverLastName")}
                            value={currentModel.driverLastName} 
                            onChange={(newValue) => editableForm.update({ driverLastName: newValue })} 
                        />
                    </CFormControl>
                </CFormFieldGroup>
                <CFormFieldGroup label="Location">
                    <CFormControl labelFor="report-search__street-address" feedback={currentModel.errors.incidentStreet} description="Street Address">
                        <CFormInput 
                            id="report-search__street-address" 
                            invalid={currentModel.hasError("incidentStreet")}
                            value={currentModel.incidentStreet} 
                            onChange={(newValue) => editableForm.update({ incidentStreet: newValue })} 
                        />
                    </CFormControl>
                    <CFormControl labelFor="report-search__city" feedback={currentModel.errors.incidentCity} description="City">
                        <CFormInput 
                            id="report-search__city" 
                            invalid={currentModel.hasError("incidentCity")}
                            value={currentModel.incidentCity} 
                            onChange={(newValue) => editableForm.update({ incidentCity: newValue })} 
                        />
                    </CFormControl>
                    <CFormControl labelFor="report-search__county" feedback={currentModel.errors.incidentCounty} description="County">
                        <CFormInput 
                            id="report-search__county"
                            invalid={currentModel.hasError("incidentCounty")}
                            value={currentModel.incidentCounty} 
                            onChange={(newValue) => editableForm.update({ incidentCounty: newValue })} 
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