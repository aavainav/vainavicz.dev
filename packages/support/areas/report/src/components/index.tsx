import React from "react";
import { useParams } from "react-router";

import { useService } from "@common/react";
import { IAsyncOperation, CAsyncLoader } from "@common/ui/dist/components/async-loader";

import ReportDetails from "./report-details";
import { IReportClientService } from "../services/client";
import { IReport } from "../models";
//import { getStateFromOri } from "../utils/ori";

type IReportParams = {
    readonly id: string;
}

interface LoadReportResult<TReport> {
    /** The data returned from fetching the details. */
    readonly data?: TReport;
    /** Errors returned from fetching the report details, if any. */
    readonly error?: string;
};

function loadReportDetails<TReport>(
    id: string, 
    client: IReportClientService
): IAsyncOperation<LoadReportResult<TReport>> {
    return async () => {
        const response = await client.getFullReport();
        if (response.success) {
            /* const stateAbbr = getStateFromOri(report.id, report.agencyOri);
            const fetchMap: Record<string, Promise<any> | null> = {};

            if (stateAbbr === "SC") {
                fetchMap.scutties = southCarolinaClient.getReportStatus(report.uniqueIdentifier);
                fetchMap.scion = null;
            }

            const keys = Object.keys(fetchMap);
            const results = await Promise.all(Object.values(fetchMap));

            console.log(keys);
            console.log(results); */

            return { data: response.result };
        } else {
            // TODO: display an error message and retry functionality if a tab/service doesn't return data.
            return { error: "There was an issue calling the ethos service." };
        } 
    };
}

export default function ReportLoader(): React.JSX.Element | null {
    const { id } = useParams<IReportParams>();
    const clientService: IReportClientService = useService<IReportClientService>(IReportClientService);

    // TODO: return a search component if the route doesn't include an id OR just return a message saying report id is required in the url?
    if (!id) {
        return (<p>A report identifier is required to search through the url, e.g `/report/1234`</p>);
    }

    return (
        <CAsyncLoader op={loadReportDetails<Array<IReport>>(id, clientService)}>
            {(reports) => {
                // 'reports' is fully typed based on your async function return type
                if (Array.isArray(reports) && reports.length > 1) {
                    return <Reports data={reports} />;
                }

                return <ReportDetails data={reports} />;
            }}
        </CAsyncLoader>
    );
}