import { DataMapper, IDataMapper } from "./data-mapper";
import { ReportDataMapResult } from "./types";

/** Oklahoma report data mapping isn't implemented yet. */
export class OklahomaDataMapper extends DataMapper implements IDataMapper {
    map(): ReportDataMapResult {
        return this.notAvailable();
    }
}
