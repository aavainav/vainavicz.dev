import React from "react";
import { CContainer } from "@common/ui/dist/components/container";
import { CForm } from "@common/ui/dist/components/form";
import { CFormInput } from "@common/ui/dist/components/form-input";

/** Defines the report search component. */
export default function ReportSearch(): React.JSX.Element {
    return (
        <CContainer id="report-search__container" type="fluid" fill>
            <CForm>
                <CFormInput id="report-identifier" label="Report Identifier" placeholder="#" />
            </CForm>
        </CContainer>
    );
}