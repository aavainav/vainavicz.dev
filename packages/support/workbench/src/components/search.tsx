import React, { useState } from "react";
import { useService } from "@common/react";
import CButton from "@common/ui/dist/components/button";
import CForm from "@common/ui/dist/components/form";
import CFormInput from "@common/ui/dist/components/form-input";

import { SearchModel } from "../models/search";
import { ISearchService } from "../services/search";

interface ISearchProps {
    readonly title?: string;
    readonly subtitle?: string;
    readonly model: SearchModel;
}

export default function Search({ title, subtitle, model }: ISearchProps): React.JSX.Element {
    const searchService = useService<ISearchService>(ISearchService);
    const [reportIdentifier, setReportIdentifier] = useState(model.reportIdentifier);

    const handleSearch = async () => {   
        const response = await searchService.searchReport(reportIdentifier);
        if (response) {
            alert(`Report found: ${JSON.stringify(response)}`);
        }
    };

    return (
        <CForm>
            <CFormInput 
                id="report-search" 
                placeholder="Report Identifier" 
                value={reportIdentifier}
                onChange={setReportIdentifier}
            />
            <CButton text="Search" onClick={handleSearch} />
        </CForm>
    );
}