import React from "react";
import { useParams } from "react-router";

import { useService } from "@common/react";
import { IAsyncOperation, CAsyncLoader } from "@common/ui/dist/components/async-loader";

import ReportDetails from "./report-details";
import { IReport } from "../models";
import { IReportClientService } from "../services/clients/client";

type IReportParams = {
    /** 
     * The id used to get the report data. There are three scenarios this id needs to handle.
     * 1. The id is a client unique identifier.
     * 2. The id is a form instance id.
     * 3. The id is a report identifier, e.g. ticket number, collision number etc.
     */
    readonly id: string;
}

function loadReport(client: IReportClientService, id: string): IAsyncOperation {
    return async () => {
        // TODO: Need to handle 3 scenarios, if they use cui, forminstance id, or report identifier.
        // 1. CUI won't be able to get report history.
        // 2. Form Instance id can get report history.
        // 3. Report Identifier we will need to search for the report first and then get the data.
        const response = await client.getReportByIdentifier(id);
        const reportHistoryResponse = await client.getReportHistory(id);
        
        // TODO: handle if there was an error returned in the result.
        if (response && response.payload) {
            const formInstance = response.payload.formInstance;
            const report: IReport = {
                id: formInstance.id.toString(),
                reportId: formInstance.id,
                uniqueIdentifier: formInstance.uniqueIdentifier,
                configurationId: formInstance.formConfigurationId,
                type: formInstance.formType,
                agencyOri: formInstance.agencyOri,
                version: formInstance.version,
                status: formInstance.status,
                authorId: formInstance.authorUser.id,
                isSupplement: formInstance.isSupplement,
                parentInstanceId: undefined,
                additionalInfo: formInstance.additionalInfo,
                serverMetadata: formInstance.serverMetadata,
                data: undefined,
                created: formInstance.created,
                createdBy: formInstance.createdByUser,
                lastUpdated: formInstance.lastUpdated,
                lastUpdatedBy: formInstance.lastUpdatedByUser,
                historyEntries: reportHistoryResponse.payload?.reportHistories ?? []
            };

            return report;
        } else {
            // TODO: redirect to 404?
            return { };
        } 
    };
}

export default function ReportLoader(): React.JSX.Element | null {
    const { id } = useParams<IReportParams>();
    const clientService = useService<IReportClientService>(IReportClientService);

    // TODO: return a search component if the route doesn't include an id OR just return a message saying report id is required in the url?
    if (!id) {
        return (<p>A report identifier is required to search through the url, e.g `/report/1234`</p>);
    }

    return (
        <CAsyncLoader op={loadReport(clientService, id)}>
            <ReportDetails />
        </CAsyncLoader>
    );
}