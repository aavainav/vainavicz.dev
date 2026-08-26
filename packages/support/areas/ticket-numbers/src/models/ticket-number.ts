import * as zod from "zod";
import { ITicketNumberTypeInfo, ITicketSourceTypeInfo, TicketNumberType, TicketSourceType } from "@api/ethos";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface ITicketNumber {
    readonly id: string;
    readonly revision: number;
    readonly agencyOri: string;
    readonly created: string;
    readonly createByFullName: string;
    readonly isInfinite: boolean;
    readonly lastUpdated: string;
    readonly lastUpdatedByFullName: string;
    readonly number: string;
    readonly numberType: ITicketNumberTypeInfo;
    readonly prefix: string;
    readonly sourceType: ITicketSourceTypeInfo;
    readonly suffix: string;
}

export interface ICreateTicketNumberOptions {
    id?: string;
    agencyOri: string;
    created: string;
    createByFullName: string;
    isInfinite: boolean;
    lastUpdated: string;
    lastUpdatedByFullName: string;
    number: string;
    numberType: ITicketNumberTypeInfo;
    prefix: string;
    sourceType: ITicketSourceTypeInfo;
    suffix: string;
}

export interface ITicketNumberModel extends IModel<ITicketNumber>, ITicketNumber {
    agencyOri: string;
    created: string;
    createByFullName: string;
    isInfinite: boolean;
    lastUpdated: string;
    lastUpdatedByFullName: string;
    number: string;
    numberType: ITicketNumberTypeInfo;
    prefix: string;
    sourceType: ITicketSourceTypeInfo;
    suffix: string;

    getSnapshot(): ITicketNumber;
}

export class TicketNumberModel extends Model<ITicketNumber> implements ITicketNumberModel {
    public agencyOri: string;
    public created: string;
    public createByFullName: string;
    public isInfinite: boolean;
    public lastUpdated: string;
    public lastUpdatedByFullName: string;
    public number: string;
    public numberType: ITicketNumberTypeInfo;
    public prefix: string;
    public sourceType: ITicketSourceTypeInfo;
    public suffix: string;

    constructor(options: ICreateTicketNumberOptions) {
        super(options.id);

        this.agencyOri = options.agencyOri;
        this.created = options.created;
        this.createByFullName = options.createByFullName;
        this.isInfinite = options.isInfinite;
        this.lastUpdated = options.lastUpdated;
        this.lastUpdatedByFullName = options.lastUpdatedByFullName;
        this.number = options.number;
        this.numberType = options.numberType;
        this.prefix = options.prefix;
        this.sourceType = options.sourceType;
        this.suffix = options.suffix;
    }

    public getSnapshot(): ITicketNumber {
        return {
            id: this.id,
            revision: this.revision,
            agencyOri: this.agencyOri,
            created: this.created,
            createByFullName: this.createByFullName,
            isInfinite: this.isInfinite,
            lastUpdated: this.lastUpdated,
            lastUpdatedByFullName: this.lastUpdatedByFullName,
            number: this.number,
            numberType: this.numberType,
            prefix: this.prefix,
            sourceType: this.sourceType,
            suffix: this.suffix,
        };
    }

    static create(options?: ICreateTicketNumberOptions): TicketNumberModel {
        return new TicketNumberModel({
            id: options?.id ?? crypto.randomUUID(),
            agencyOri: options?.agencyOri ?? "",
            created: options?.created ?? "",
            createByFullName: options?.createByFullName ?? "",
            isInfinite: options?.isInfinite ?? false,
            lastUpdated: options?.lastUpdated ?? "",
            lastUpdatedByFullName: options?.lastUpdatedByFullName ?? "",
            number: options?.number ?? "",
            numberType: options?.numberType ?? { id: 0, type: TicketNumberType.long },
            prefix: options?.prefix ?? "",
            sourceType: options?.sourceType ?? { id: 0, type: TicketSourceType.citation },
            suffix: options?.suffix ?? "",
        });
    }

    protected getValidation(): IModelValidation<ITicketNumber, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            number: zod.string().min(1, "The ticket number is required."),
            agencyOri: zod.string().min(1, "The agency ori is required.")
        }));
    }
}
