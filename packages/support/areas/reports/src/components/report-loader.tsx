import { LoaderFunctionArgs } from "react-router";
import { IFormInstance } from "@api/ethos";
import { useService } from "@common/react";

import { IReportService } from "../services";
import { isUuidV4 } from "../utils/string";

export interface IReportLoaderResult {
    readonly report: IFormInstance;
}

export async function reportLoader({ params }: LoaderFunctionArgs): Promise<IReportLoaderResult> {
    const { uniqueIdentifier } = params;

    if (!uniqueIdentifier || !isUuidV4(uniqueIdentifier)) {
        throw new Response("Bad Request: Invalid ID", { status: 400 });
    }

    const reportService = useService<IReportService>(IReportService);
    const response = await reportService.getReportByIdentifier(uniqueIdentifier)

    // TODO: Handle error responses.
    if (!response.success || !response.result) {
        throw new Response("Bad Request", { status: 400 });
    }

    return { report: response.result };
}