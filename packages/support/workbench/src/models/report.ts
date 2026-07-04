import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

/** The report statuses. This is based on form statuses in ethos. */
export enum ReportStatus {
    draft = 0,
    inProgress = 1,
    approved = 2,
    rejected = 3,
    accepted = 4,
    inReview = 7,
    archived = 9,
    supplemented = 10,
    void = 11,
    issued = 12,
    pending_notes = 13
}

/** The interface for a report. Based on the form instance data model. */
export interface IReport {
    readonly id: string;
    /** The id of the report. */
    readonly reportId: number;
    /** The unique identifier of the report. */
    readonly uniqueIdentifier: string;
    /** The form configuration ID. */
    readonly configurationId: string;
    /** The form type of the report. */
    readonly type: string;
    /** The agency ORI of the report. */
    readonly agencyOri: string;
    /** The version of the report. */
    readonly version: string;
    /** The status of the report. */
    readonly status: ReportStatus;
    /** The author ID of the report. */
    readonly authorId: number;
    /** Whether the report is a supplement. */
    readonly isSupplement: boolean;
    /** The parent instance ID of the report, if applicable. */
    readonly parentInstanceId?: number;
    /** The ID of the report in ElasticSearch. Usually the same as the unique identifier. */
    readonly elasticSearchId: string;
    /** Additional information about the report. TODO: Define a more specific type for the additional info. */
    readonly additionalInfo: any;
    /** Server metadata for the report. TODO: Define a more specific type for the server metadata. */
    readonly serverMetadata: any;
    /** The data associated with the report. TODO: Define a more specific type for the data. */
    readonly data: any;
    /** The date and time the report was created. */
    readonly created: Date;
    /** The ID of the user who created the report. */
    readonly createdBy: number;
    /** The date and time the report was last updated. */
    readonly lastUpdated: Date;
    /** The ID of the user who last updated the report. */
    readonly lastUpdatedBy: number;
}

export interface IReportAttributes extends Omit<IReport, "id" | "revision"> {
}

export interface ICreateReportOptions {
    id: string;
    reportId: number;
    uniqueIdentifier: string;
    configurationId: string;
    type: string;
    agencyOri: string;
    version: string;
    status: ReportStatus;
    authorId: number;
    isSupplement: boolean;
    parentInstanceId?: number;
    elasticSearchId: string;
    additionalInfo: any;
    serverMetadata: any;
    data: any;
    created: Date;
    createdBy: number;
    lastUpdated: Date;
    lastUpdatedBy: number;
}

export interface IReportModel extends IModel<IReport>, IReport {
    reportId: number;
    uniqueIdentifier: string;
    configurationId: string;
    type: string;
    agencyOri: string;
    version: string;
    status: ReportStatus;
    authorId: number;
    isSupplement: boolean;
    parentInstanceId?: number;
    elasticSearchId: string;
    additionalInfo: any;
    serverMetadata: any;
    data: any;
    created: Date;
    createdBy: number;
    lastUpdated: Date;
    lastUpdatedBy: number;

    getSnapshot(): IReport;
}

export class ReportModel extends Model<IReport> implements IReportModel {
    reportId: number;
    uniqueIdentifier: string;
    configurationId: string;
    type: string;
    agencyOri: string;
    version: string;
    status: ReportStatus;
    authorId: number;
    isSupplement: boolean;
    parentInstanceId?: number;
    elasticSearchId: string;
    additionalInfo: any;
    serverMetadata: any;
    data: any;
    created: Date;
    createdBy: number;
    lastUpdated: Date;
    lastUpdatedBy: number;

    constructor(options: ICreateReportOptions) {
        super(options.id);

        this.reportId = options.reportId;
        this.uniqueIdentifier = options.uniqueIdentifier;
        this.configurationId = options.configurationId;
        this.type = options.type;
        this.agencyOri = options.agencyOri;
        this.version = options.version;
        this.status = options.status;
        this.authorId = options.authorId;
        this.isSupplement = options.isSupplement;
        this.parentInstanceId = options.parentInstanceId;
        this.elasticSearchId = options.elasticSearchId;
        this.additionalInfo = options.additionalInfo;
        this.serverMetadata = options.serverMetadata;
        this.data = options.data;
        this.created = options.created;
        this.createdBy = options.createdBy;
        this.lastUpdated = options.lastUpdated;
        this.lastUpdatedBy = options.lastUpdatedBy;
    }
    

    public getSnapshot(): IReport {
        return {
            id: this.id,
            reportId: this.reportId,
            uniqueIdentifier: this.uniqueIdentifier,
            configurationId: this.configurationId,
            type: this.type,
            agencyOri: this.agencyOri,
            version: this.version,
            status: this.status,
            authorId: this.authorId,
            isSupplement: this.isSupplement,
            parentInstanceId: this.parentInstanceId,
            elasticSearchId: this.elasticSearchId,
            additionalInfo: this.additionalInfo,
            serverMetadata: this.serverMetadata,
            data: this.data,
            created: this.created,
            createdBy: this.createdBy,
            lastUpdated: this.lastUpdated,
            lastUpdatedBy: this.lastUpdatedBy
        };
    }

    static create(options: ICreateReportOptions): ReportModel {
        return new ReportModel(options);
    }

    protected getValidation(): IModelValidation<IReport, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "id is required."),
            reportId: zod.number().min(1, "reportId is required."),
            uniqueIdentifier: zod.string().min(1, "uniqueIdentifier is required."),
            configurationId: zod.string().min(1, "configurationId is required."),
            type: zod.string().min(1, "type is required."),
            agencyOri: zod.string().min(1, "agencyOri is required."),
            version: zod.string().min(1, "version is required."),
            status: zod.enum(ReportStatus),
            authorId: zod.number(),
            isSupplement: zod.boolean(),
            parentInstanceId: zod.number().optional(),
            elasticSearchId: zod.string(),
            additionalInfo: zod.any(),
            serverMetadata: zod.any(),
            data: zod.any(),
            created: zod.instanceof(Date),
            createdBy: zod.number(),
            lastUpdated: zod.instanceof(Date),
            lastUpdatedBy: zod.number()
        }));
    }
}