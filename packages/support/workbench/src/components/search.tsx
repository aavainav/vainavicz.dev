import React, { useState } from "react";
//import { useService } from "@common/react";
import CButton from "@common/ui/dist/components/button";
import CForm from "@common/ui/dist/components/form";
import CFormInput from "@common/ui/dist/components/form-input";

import { ReportModel, ReportStatus } from "../models/report";
import { SearchModel } from "../../../search/src/models/search";
//import { ISearchService } from "../services/search";

interface ISearchProps {
    readonly title?: string;
    readonly subtitle?: string;
    readonly model: SearchModel;

    setCurrentReport: React.Dispatch<React.SetStateAction<ReportModel | undefined>>;
}

export default function Search({ title, subtitle, model, setCurrentReport }: ISearchProps): React.JSX.Element {
    //const searchService = useService<ISearchService>(ISearchService);
    const [reportIdentifier, setReportIdentifier] = useState(model.reportIdentifier);

    const handleSearch = async () => {   
        //const response = await searchService.searchReport(reportIdentifier);
        setCurrentReport(ReportModel.create({ 
            id: crypto.randomUUID(),
            reportId: 1234,
            uniqueIdentifier: "21345",
            configurationId: "1",
            type: "CRASH",
            agencyOri: "SC3999999",
            version: "1",
            status: ReportStatus.issued,
            authorId: 1234,
            isSupplement: false,
            parentInstanceId: undefined,
            elasticSearchId: "21345",
            additionalInfo: {},
            serverMetadata: {},
            data: {},
            created: new Date(),
            createdBy: 3,
            lastUpdated: new Date(),
            lastUpdatedBy: 3
        }));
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