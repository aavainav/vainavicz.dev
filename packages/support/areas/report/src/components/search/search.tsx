import React from "react";
import { CContainer } from "@common/ui/dist/components/container";
import { CForm } from "@common/ui/dist/components/form";
import { CFormInput } from "@common/ui/dist/components/form-input";

/** Defines the report search component. */
export default function ReportSearch(): React.JSX.Element {
    return (
        <CContainer>
            <CForm>
                <CFormInput id="report-identifier" placeholder="Report Identifier" placeholderItalics />
            </CForm>
        </CContainer>
    );
}