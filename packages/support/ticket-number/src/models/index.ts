import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface ITicketNumber {
    readonly id: string;
    readonly name: string;
}

export interface ICreateTicketNumberOptions {
    id?: string;
    name: string;
}

export interface ITicketNumberModel extends IModel<ITicketNumber>, ITicketNumber {
    name: string;

    getSnapshot(): ITicketNumber;
}

export class TicketNumberModel extends Model<ITicketNumber> implements ITicketNumberModel {
    public name: string;

    constructor(options: ICreateTicketNumberOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): ITicketNumber {
        return {
            id: this.id,
            name: this.name
        };
    }

    static create(options: ICreateTicketNumberOptions): TicketNumberModel {
        return new TicketNumberModel({
            id: crypto.randomUUID(),
            name: options.name
        });
    }

    protected getValidation(): IModelValidation<ITicketNumber, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}