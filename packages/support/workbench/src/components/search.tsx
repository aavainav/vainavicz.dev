import * as React from "react";
import CForm from "@common/ui/dist/components/form";
import CFormInput from "@common/ui/dist/components/form-input";

import { SearchModel } from "../models/search";

interface ISearchProps {
    readonly title?: string;
    readonly subtitle?: string;
    readonly model?: SearchModel;
}

export default function Search({ title, subtitle, model }: ISearchProps): React.JSX.Element {
    return (
        <CForm>
            <CFormInput 
                id="report-search" 
                placeholder="Report Identifier" 
                value={model?.reportIdentifier} 
            />
        </CForm>
    );
}