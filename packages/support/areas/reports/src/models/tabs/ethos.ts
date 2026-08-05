import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IEthosTab {
    readonly id: string;
    readonly formId: number;
    readonly name: string;
    readonly uniqueIdentifier?: string;
    readonly formConfigurationId?: string;
    readonly formType?: string;
    readonly version?: string;
    readonly status?: string;
    readonly isSupplement?: boolean;
    readonly inboxId?: string;
    readonly inboxName?: string;
    readonly wfInboxId?: string;
    readonly serializedData?: string;
    readonly authorUser?: {
        readonly id?: string;
        readonly fullName?: string;
        readonly officerId?: string;
    };
}

export interface ICreateEthosOptions {
    id?: string;
    formId: number;
    name: string;
    uniqueIdentifier?: string;
    formConfigurationId?: string;
    formType?: string;
    version?: string;
    status?: string;
    isSupplement?: boolean;
    inboxId?: string;
    inboxName?: string;
    wfInboxId?: string;
    serializedData?: string;
    authorUser?: {
        readonly id?: string;
        readonly fullName?: string;
        readonly officerId?: string;
    };
}

export interface IEthosTabModel extends IModel<IEthosTab>, IEthosTab {
    formId: number;
    name: string;
    uniqueIdentifier?: string;
    formConfigurationId?: string;
    formType?: string;
    version?: string;
    status?: string;
    isSupplement?: boolean;
    inboxId?: string;
    inboxName?: string;
    wfInboxId?: string;
    serializedData?: string;
    authorUser?: {
        readonly id?: string;
        readonly fullName?: string;
        readonly officerId?: string;
    };

    getSnapshot(): IEthosTab;
}

export class EthosTabModel extends Model<IEthosTab> implements IEthosTabModel {
    public formId: number;
    public name: string;
    public uniqueIdentifier?: string;
    public formConfigurationId?: string;
    public formType?: string;
    public version?: string;
    public status?: string;
    public isSupplement?: boolean;
    public inboxId?: string;
    public inboxName?: string;
    public wfInboxId?: string;
    public serializedData?: string;
    public authorUser?: {
        readonly id?: string;
        readonly fullName?: string;
        readonly officerId?: string;
    };

    constructor(options: ICreateEthosOptions) {
        super(options.id);

        this.formId = options.formId;
        this.name = options.name;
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
    }

    public getSnapshot(): IEthosTab {
        return {
            id: this.id,
            formId: this.formId,
            name: this.name,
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
            authorUser: this.authorUser
        };
    }

    /** A factory function to create a new instance of the ethos tab model. */
    static create(options?: ICreateEthosOptions): EthosTabModel {
        return new EthosTabModel({
            id: options?.id ?? crypto.randomUUID(),
            formId: options?.formId ?? 0,
            name: options?.name ?? "",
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
            authorUser: options?.authorUser
        });
    }

    protected getValidation(): IModelValidation<IEthosTab, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required."),
            uniqueIdentifier: zod.string().optional(),
            formConfigurationId: zod.string().optional(),
            formType: zod.string().optional(),
            version: zod.string().optional(),
            status: zod.string().optional(),
            isSupplement: zod.boolean().optional(),
            inboxId: zod.string().optional(),
            inboxName: zod.string().optional(),
            wfInboxId: zod.string().optional(),
            serializedData: zod.string().optional(),
            authorUser: zod.object({
                id: zod.string().optional(),
                fullName: zod.string().optional(),
                officerId: zod.string().optional()
            }).optional()
        }));
    }
}