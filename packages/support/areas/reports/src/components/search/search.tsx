import React, { useState } from "react";

import { CButton } from "@common/ui/dist/components/button";
import { CContainer } from "@common/ui/dist/components/container";
import { CForm } from "@common/ui/dist/components/form";
import { CFormFieldGroup } from "@common/ui/dist/components/form-field-group";
import { CFormInput } from "@common/ui/dist/components/form-input";

import { SearchModel } from "../../models/search";

/** Defines the report search component. */
export default function ReportSearch(): React.JSX.Element {
    const [model] = useState<SearchModel>(SearchModel.create());

    

    return (
        <CContainer id="report-search__container" type="fluid" fill>
            <CForm>
                <CFormInput id="report-search__identifier" label="Report Identifier" placeholder="#" />
                <CFormFieldGroup label="Location">
                    <CFormInput id="report-search__street-address" placeholder="Street Address" value={model.reportIdentifier} />
                    <CFormInput id="report-search__city" placeholder="City" />
                    <CFormInput id="report-search__state" placeholder="State" />
                    <CFormInput id="report-search__zip-code" placeholder="Zip" />
                </CFormFieldGroup>
                <CButton 
                    id="report-search__submit"
                    type="submit"
                    variant="outline-secondary"
                    block
                >
                    Search
                </CButton>
            </CForm>
        </CContainer>
    );
}