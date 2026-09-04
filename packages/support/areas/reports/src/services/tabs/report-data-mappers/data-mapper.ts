import * as zod from "zod";
import { IFormInstance } from "@api/ethos";
import { createParser } from "@common/zod";

import { ErrorLevel, ITabError } from "../tab";
import { IReportDataMapError, notAvailableError, ReportDataMapResult } from "./types";

/** Maps a report's raw serialized data into the shape the form catalog needs to resolve and populate a form for it. */
export interface IDataMapper {
    /** Maps the given report, or returns the errors that stopped it from being mapped. */
    map(report: IFormInstance): ReportDataMapResult | Promise<ReportDataMapResult>;
}

/** A report's serialized data, parsed against the schema of the form it maps to. */
interface IParseSuccess<TData> {
    readonly success: true;
    readonly data: TData;
}

/** Represents an abstract base class for a report data mapper. */
export abstract class DataMapper implements IDataMapper {
    /** The result returned for a report this mapper has no form for. */
    protected notAvailable(): IReportDataMapError {
        return { success: false, errors: [notAvailableError] };
    }

    /** Parses a report's serialized data against a schema; a failed parse comes back as the errors to return. */
    protected parse<TData>(schema: zod.Schema<TData>, report: IFormInstance): IParseSuccess<TData> | IReportDataMapError {
        const result = createParser<TData>(schema).parse(report.serializedData!);

        return result.success
            ? { success: true, data: result.data }
            : { success: false, errors: this.toTabErrors(result.error.issues) };
    }

    /** Maps a schema's parse issues to the errors the tab renders. */
    protected toTabErrors(issues: Array<{ path: PropertyKey[]; message: string }>): Array<ITabError> {
        return issues.map(issue => ({
            title: issue.path.toString(),
            message: issue.message,
            errorLevel: ErrorLevel.error
        }));
    }

    /** Maps the data to the desired report viewer data. */
    abstract map(report: IFormInstance): ReportDataMapResult | Promise<ReportDataMapResult>;
}
