import React from "react";
import { useParams } from "react-router";

import { useService } from "@common/react";
import { IAsyncOperation, CAsyncLoader } from "@common/ui/dist/components/async-loader";

import { IReportClientService } from "../services/client";
import { IReport } from "../models";
import ReportDetails from "./details";
//import { getStateFromOri } from "../utils/ori";

type IReportParams = {
    readonly id: string;
}

function loadReportDetails(id: string, client: IReportClientService): IAsyncOperation<any> {
    return async () => {
        //const response = await client.getFullReport();

        const report: IReport = {
                id: "1",
                reportId: 1,
                uniqueIdentifier: "1",
                configurationId: 1,
                type: "1",
                agencyOri: "1",
                version: 1,
                status: 1,
                authorId: 1,
                isSupplement: false,
                parentInstanceId: undefined,
                additionalInfo: "1",
                serverMetadata: "1",
                data: undefined,
                created: "1",
                createdBy: {
                        additionalInfo: {
                            isNotifyNewReleased: true,
                            subscribeToNotificationEmails: true
                        },
                        agency: {
                            additionalInfo: { hideHistoricNCICResponses: true },
                            address1: "",
                            address2: "",
                            applicationId: 20,
                            city: "Charleston",
                            name: "South Carolina Police Department",
                            ori: "SC3999999",
                            state: "SC",
                            userCount: 0,
                            zip: ""
                        },
                        disabled: false,
                        email: "auto@gmail.com",
                        externalUserId: "LexisNexisSupport",
                        firstName: "Automation",
                        fullName: "Automation User 123",
                        id: 0,
                        lastName: "User 123",
                        officerId: "0000-0000",
                        phone: "(123) 123-4567",
                        userName: "LexisNexisSupport"
                    },
                lastUpdated: "1",
                lastUpdatedBy: {
                        additionalInfo: {
                            isNotifyNewReleased: true,
                            subscribeToNotificationEmails: true
                        },
                        agency: {
                            additionalInfo: { hideHistoricNCICResponses: true },
                            address1: "",
                            address2: "",
                            applicationId: 20,
                            city: "Charleston",
                            name: "South Carolina Police Department",
                            ori: "SC3999999",
                            state: "SC",
                            userCount: 0,
                            zip: ""
                        },
                        disabled: false,
                        email: "auto@gmail.com",
                        externalUserId: "LexisNexisSupport",
                        firstName: "Automation",
                        fullName: "Automation User 123",
                        id: 0,
                        lastName: "User 123",
                        officerId: "0000-0000",
                        phone: "(123) 123-4567",
                        userName: "LexisNexisSupport"
                    },
                historyEntries: []
            };

        return report;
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
        <CAsyncLoader op={loadReportDetails(id, clientService)} inject>
            {(reports) => {
                if (Array.isArray(reports) && reports.length > 1) {
                    return <ReportDetails />;
                }

                return <ReportDetails />;
            }}
        </CAsyncLoader>
    );
}