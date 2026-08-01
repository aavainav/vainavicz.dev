import React from "react";
import { useParams } from "react-router";

import { useService } from "@common/react";
import { IAsyncOperation, CAsyncLoader } from "@common/ui/dist/components/async-loader";
import { CIcon } from "@common/ui/dist/components/icon";
import { IToastService } from "@support/workbench";

import { IReportService } from "../services/report";
import ReportDetails from "./details";
import { isUuidV4 } from "../utils/string";

type IReportParams = {
    readonly stateAbbreviation: string;
    readonly uniqueIdentifier: string;
}

function loadReportDetails(uniqueIdentifier: string, reportService: IReportService, toastService: IToastService): IAsyncOperation<any> {
    return async () => {
        const response = await reportService.getReportByIdentifier(uniqueIdentifier);

        if (!response.success && response.error) {
            toastService.showToast({ type: "danger", message: `There was an issue fetching the data from ethos: ${response.error}` });
        }

        return response.result;
    };
}

export default function ReportLoader(): React.JSX.Element | null {
    const { uniqueIdentifier } = useParams<IReportParams>();
    const reportService: IReportService = useService<IReportService>(IReportService);
    const toastService: IToastService = useService<IToastService>(IToastService);

    if (!uniqueIdentifier || !isUuidV4(uniqueIdentifier)) {
        return (
            <div className="d-flex border p-4 justify-content-center">
                <span className="d-flex align-items-center text-muted fst-italic">
                    <span className="me-4"><CIcon icon="exclamation-circle-fill" size="lg" /></span>
                    The client unique identifier is required and in the correct format to search for a report - <span className="fst-italic">xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx</span>
                </span>
            </div>
        );
    }

    return (
        <CAsyncLoader op={loadReportDetails(uniqueIdentifier, reportService, toastService)} inject>
            {(_reports) => { return <ReportDetails />; }}
        </CAsyncLoader>
    );
}