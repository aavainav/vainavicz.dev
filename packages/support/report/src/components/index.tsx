import React from "react";
import { useParams } from "react-router";

import { useService } from "@common/react";
import CAsyncLoader, { IAsyncOperation } from "@common/ui/dist/components/async-loader";

import { ReportModel } from "../models";
import { IReportClientService } from "../services/client";
import ReportDetails from "./report-details";

type IReportParams = {
    /** The report identifier, this is usually the ticket number, crash report number etc. */
    readonly id: string;
}

function loadReport(client: IReportClientService, id: string): IAsyncOperation {
    return async () => {
        const response = await client.getReportByIdentifier(id);
        
        // TODO: handle if there was an error returned in the result.
        if (response && response.payload) return ReportModel.create(response.payload);
        else {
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