import React from "react";
import { useParams } from "react-router";

import { useService } from "@common/react";
import CAsyncLoader, { IAsyncOperation } from "@common/ui/dist/components/async-loader";

import ReportDetails from "./report-details";
import { ReportModel } from "../models";
import { IReportClientService } from "../services/client";

type IReportParams = {
    /** The report identifier, this is usually the ticket number, crash report number etc. */
    readonly id: string;
}

function loadReport(client: IReportClientService, id: string): IAsyncOperation {
    return async () => {
        const response = await client.getReportByIdentifier(id);
        
        // TODO: handle if there was an error returned in the result.
        if (response && response.payload) {
            return ReportModel.create({
                id: crypto.randomUUID(),
                reportId: response.payload.formInstance.id,
                uniqueIdentifier: response.payload.formInstance.uniqueIdentifier,
                configurationId: response.payload.formInstance.formConfigurationId,
                type: response.payload.formInstance.formType,
                agencyOri: response.payload.formInstance.agencyOri,
                version: response.payload.formInstance.version,
                status: response.payload.formInstance.status,
                authorId: response.payload.formInstance.authorUser.id,
                isSupplement: response.payload.formInstance.isSupplement,
                parentInstanceId: undefined,
                additionalInfo: response.payload.formInstance.additionalInfo,
                serverMetadata: response.payload.formInstance.serverMetadata,
                data: undefined,
                created: response.payload.formInstance.created,
                createdBy: response.payload.formInstance.createdByUser,
                lastUpdated: response.payload.formInstance.lastUpdated,
                lastUpdatedBy: response.payload.formInstance.lastUpdatedByUser
            });
        }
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