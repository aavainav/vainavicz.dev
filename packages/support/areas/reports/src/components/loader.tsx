import React from "react";
import { useParams } from "react-router";

import { useService } from "@common/react";
import { IAsyncOperation, CAsyncLoader } from "@common/ui/dist/components/async-loader";
import { CIcon } from "@common/ui/dist/components/icon";

import { IReportService } from "../services/report";
import ReportDetails from "./details";
import { isNumeric } from "../utils/number";
import { isUuidV4 } from "../utils/string";
import { IToastService } from "@support/workbench";


type IReportParams = {
    readonly id: string;
}

function loadReportDetails(id: string, reportService: IReportService, toastService: IToastService): IAsyncOperation<any> {
    return async () => {
        const response = await reportService.getReport(undefined, id);

        if (!response.success && response.error) {
            toastService.showToast({ type: "danger", message: `There was an issue fetching the data from ethos: ${response.error}` });
        }

        return response.result;
    };
}

export default function ReportLoader(): React.JSX.Element | null {
    const { id } = useParams<IReportParams>();
    const reportService: IReportService = useService<IReportService>(IReportService);
    const toastService: IToastService = useService<IToastService>(IToastService);

    if (!id || (!isNumeric(id) && !isUuidV4(id))) {
        return (
            <div className="d-flex border p-4 justify-content-center">
                <span className="d-flex align-items-center text-muted fst-italic">
                    <span className="me-4"><CIcon icon="exclamation-circle-fill" size="lg" /></span>
                    The form instance id or the client unique identifier is required to search for a report.
                </span>
            </div>
        );
    }

    return (
        <CAsyncLoader op={loadReportDetails(id, reportService, toastService)} inject>
            {(_reports) => { return <ReportDetails />; }}
        </CAsyncLoader>
    );
}