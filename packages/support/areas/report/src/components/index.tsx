import React from "react";
import { useParams } from "react-router";

import { useService } from "@common/react";
import { IAsyncOperation, CAsyncLoader } from "@common/ui/dist/components/async-loader";

import ReportDetails from "./report-details";
import { IReport } from "../models";
import { IReportClientService, ISouthCarolinaClientService } from "../services/clients";
import { getStateFromOri } from "../utils/ori";

type IReportParams = {
    /** 
     * The id used to get the report data. There are three scenarios this id needs to handle.
     * 1. The id is a client unique identifier.
     * 2. The id is a form instance id.
     * 3. The id is a report identifier, e.g. ticket number, collision number etc.
     */
    readonly id: string;
}

interface LoadReportResult<TReport> {
    /** The data returned from fetching the details. */
    readonly data?: TReport;
    /** Errors returned from fetching the report details, if any. */
    readonly error?: string; 
};

function loadReportDetails(
    id: string, 
    client: IReportClientService,
    southCarolinaClient: ISouthCarolinaClientService
): IAsyncOperation<LoadReportResult<any>> {
    return async () => {
        const response = await client.getReportByIdentifier(id);
        const reportHistoryResponse = await client.getReportHistory(id);
        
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

            const stateAbbr = getStateFromOri(report.id, report.agencyOri);
            const fetchMap: Record<string, Promise<any> | null> = {};

            if (stateAbbr === "SC") {
                fetchMap.scutties = southCarolinaClient.getReportStatus(report.uniqueIdentifier);
                fetchMap.scion = null;
            }

            const keys = Object.keys(fetchMap);
            const results = await Promise.all(Object.values(fetchMap));

            console.log(keys);
            console.log(results);

            return { data: report };
        } else {
            // TODO: display an error message and retry functionality if a tab/service doesn't return data.
            return { error: "There was an issue calling the ethos service." };
        } 
    };
}

export default function ReportLoader(): React.JSX.Element | null {
    const { id } = useParams<IReportParams>();
    const clientService: IReportClientService = useService<IReportClientService>(IReportClientService);
    const southCarolinaClientService: ISouthCarolinaClientService = useService<ISouthCarolinaClientService>(ISouthCarolinaClientService);

    // TODO: return a search component if the route doesn't include an id OR just return a message saying report id is required in the url?
    if (!id) {
        return (<p>A report identifier is required to search through the url, e.g `/report/1234`</p>);
    }

    return (
        <CAsyncLoader op={loadReportDetails(id, clientService, southCarolinaClientService)}>
            <ReportDetails />
        </CAsyncLoader>
    );
}