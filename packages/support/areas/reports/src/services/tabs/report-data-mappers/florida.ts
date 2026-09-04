import { DataMapper, IDataMapper } from "./data-mapper";
import { ReportDataMapResult } from "./types";

/** Florida report data mapping isn't implemented yet. */
export class FloridaDataMapper extends DataMapper implements IDataMapper {
    map(): ReportDataMapResult {
        return this.notAvailable();
    }
}
