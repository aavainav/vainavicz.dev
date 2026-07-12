import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IQueue {
    readonly id: string;
    readonly name: string;
}

export interface ICreateQueueOptions {
    id?: string;
    name: string;
}

export interface IQueueModel extends IModel<IQueue>, IQueue {
    name: string;

    getSnapshot(): IQueue;
}

export class QueueModel extends Model<IQueue> implements IQueueModel {
    public name: string;

    constructor(options: ICreateQueueOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): IQueue {
        return {
            id: this.id,
            name: this.name
        };
    }

    static create(options: ICreateQueueOptions): QueueModel {
        return new QueueModel({
            id: crypto.randomUUID(),
            name: options.name
        });
    }

    protected getValidation(): IModelValidation<IQueue, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}