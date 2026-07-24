import React, { useState } from "react";

import { CButton } from "@common/ui/dist/components/button";
import { CContainer } from "@common/ui/dist/components/container";
import { CForm } from "@common/ui/dist/components/form";
//import { CFormFieldGroup } from "@common/ui/dist/components/form-field-group";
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

        if (model.reportIdentifier.trim()) {
            setIsLoading(true);

            try {
                await onSearch(model.reportIdentifier);
            } finally {
                setIsLoading(false);
            }
        }
    };

    return (
        <CContainer id="report-search__container" type="fluid" fill>
            <CForm>
                <CFormInput id="report-search__identifier" label="Report Identifier" placeholder="#" value={model.reportIdentifier} onChange={(newValue) => setModel(prev => prev.copy({ reportIdentifier: newValue }))} />
                {/* <CFormFieldGroup label="Location">
                    <CFormInput id="report-search__street-address" placeholder="Street Address" />
                    <CFormInput id="report-search__city" placeholder="City" />
                    <CFormInput id="report-search__state" placeholder="State" />
                    <CFormInput id="report-search__zip-code" placeholder="Zip" />
                </CFormFieldGroup> */}
                <CButton 
                    id="report-search__submit"
                    type="submit"
                    variant="outline-secondary"
                    onClick={onSubmit}
                    block
                >
                    Search
                    {isLoading && <CSpinner />}
                </CButton>
            </CForm>
        </CContainer>
    );
}