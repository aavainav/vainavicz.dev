import { DataMapper, IDataMapper } from "./data-mapper";
import { ReportDataMapResult } from "./types";

/** Illinois report data mapping isn't implemented yet. */
export class IllinoisDataMapper extends DataMapper implements IDataMapper {
    map(): ReportDataMapResult {
        return this.notAvailable();
    }
}
