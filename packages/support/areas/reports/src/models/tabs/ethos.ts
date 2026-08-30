import * as zod from "zod";
import { IUser } from "@api/ethos";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";
import { IndexedDbData } from "@support/workbench";

export interface IEthosTab {
    readonly id: string;
    readonly formId: number;
    readonly uniqueIdentifier?: string;
    readonly formConfigurationId?: number;
    readonly formType?: string;
    readonly version?: number;
    readonly status?: string;
    readonly isSupplement?: boolean;
    readonly inboxId?: string;
    readonly inboxName?: string;
    readonly wfInboxId?: string;
    readonly serializedData?: string;
    readonly authorUser?: IUser;
    readonly indexedDbData?: Array<IndexedDbData>;
}

export interface ICreateEthosOptions {
    id?: string;
    formId: number;
    uniqueIdentifier?: string;
    formConfigurationId?: number;
    formType?: string;
    version?: number;
    status?: string;
    isSupplement?: boolean;
    inboxId?: string;
    inboxName?: string;
    wfInboxId?: string;
    serializedData?: string;
    authorUser?: IUser;
    indexedDbData?: Array<IndexedDbData>;
}

export interface IEthosTabModel extends IModel<IEthosTab>, IEthosTab {
    formId: number;
    uniqueIdentifier?: string;
    formConfigurationId?: number;
    formType?: string;
    version?: number;
    status?: string;
    isSupplement?: boolean;
    inboxId?: string;
    inboxName?: string;
    wfInboxId?: string;
    serializedData?: string;
    authorUser?: IUser;
    indexedDbData?: Array<IndexedDbData>;

    getSnapshot(): IEthosTab;
}

/** Defines the model for the ethos tab. */
export class EthosTabModel extends Model<IEthosTab> implements IEthosTabModel {
    public formId: number;
    public uniqueIdentifier?: string;
    public formConfigurationId?: number;
    public formType?: string;
    public version?: number;
    public status?: string;
    public isSupplement?: boolean;
    public inboxId?: string;
    public inboxName?: string;
    public wfInboxId?: string;
    public serializedData?: string;
    public authorUser?: IUser;
    public indexedDbData?: Array<IndexedDbData>;

    constructor(options: ICreateEthosOptions) {
        super(options.id);

        this.formId = options.formId;
        this.uniqueIdentifier = options.uniqueIdentifier;
        this.formConfigurationId = options.formConfigurationId;
        this.formType = options.formType;
        this.version = options.version;
        this.status = options.status;
        this.isSupplement = options.isSupplement;
        this.inboxId = options.inboxId;
        this.inboxName = options.inboxName;
        this.wfInboxId = options.wfInboxId;
        this.serializedData = options.serializedData;
        this.authorUser = options.authorUser;
        this.indexedDbData = options.indexedDbData;
    }

    public getSnapshot(): IEthosTab {
        return {
            id: this.id,
            formId: this.formId,
            uniqueIdentifier: this.uniqueIdentifier,
            formConfigurationId: this.formConfigurationId,
            formType: this.formType,
            version: this.version,
            status: this.status,
            isSupplement: this.isSupplement,
            inboxId: this.inboxId,
            inboxName: this.inboxName,
            wfInboxId: this.wfInboxId,
            serializedData: this.serializedData,
            authorUser: this.authorUser,
            indexedDbData: this.indexedDbData
        };
    }

    /** A factory function to create a new instance of the ethos tab model. */
    static create(options?: ICreateEthosOptions): EthosTabModel {
        return new EthosTabModel({
            id: options?.id ?? crypto.randomUUID(),
            formId: options?.formId ?? 0,
            uniqueIdentifier: options?.uniqueIdentifier,
            formConfigurationId: options?.formConfigurationId,
            formType: options?.formType,
            version: options?.version,
            status: options?.status,
            isSupplement: options?.isSupplement,
            inboxId: options?.inboxId,
            inboxName: options?.inboxName,
            wfInboxId: options?.wfInboxId,
            serializedData: options?.serializedData,
            authorUser: options?.authorUser,
            indexedDbData: options?.indexedDbData
        });
    }

    protected getValidation(): IModelValidation<IEthosTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            formId: zod.number(),
            uniqueIdentifier: zod.string().optional(),
            formConfigurationId: zod.number().optional(),
            formType: zod.string().optional(),
            version: zod.number().optional(),
            status: zod.string().optional(),
            isSupplement: zod.boolean().optional(),
            inboxId: zod.string().optional(),
            inboxName: zod.string().optional(),
            wfInboxId: zod.string().optional(),
            serializedData: zod.string().optional(),
            // TODO: create a zod schema for user object.
            authorUser: zod.unknown().optional()
        }));
    }
}