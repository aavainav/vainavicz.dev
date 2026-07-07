import React from "react";
import { useParams } from "react-router";

import { useService } from "@common/react";
import CAsyncLoader, { IAsyncOperation } from "@common/ui/dist/components/async-loader";

import { ReportModel } from "../models";
import { IReportClientService } from "../services/client";
import ReportDetails from "./report-details";

type IReportParams = {
    readonly reportIdentifier: string;
}

function loadReport(client: IReportClientService, id: string): IAsyncOperation {
    return async () => {
        const report = await client.getReportByIdentifier(id);
        
        if (report) return ReportModel.create();
        else {
            // TODO: redirect to 404?
            return { };
        } 
    };
}

export default function ReportLoader(): React.JSX.Element | null {
    const { reportIdentifier } = useParams<IReportParams>();
    const clientService = useService<IReportClientService>(IReportClientService);

    // TODO: return a search component if the route doesn't include an id.
    if (!reportIdentifier) {
        return null;
    }

    return (
        <CAsyncLoader op={loadReport(clientService, reportIdentifier)}>
            <ReportDetails />
        </CAsyncLoader>
    );
}