import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IWorkbench {
    readonly id: string;
    readonly name: string;
}

export interface ICreateWorkbenchOptions {
    id?: string;
    name: string;
}

export interface IWorkbenchModel extends IModel<IWorkbench>, IWorkbench {
    name: string;

    getSnapshot(): IWorkbench;
}

export class WorkbenchModel extends Model<IWorkbench> implements IWorkbenchModel {
    public name: string;

    constructor(options: ICreateWorkbenchOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): IWorkbench {
        return {
            id: this.id,
            name: this.name
        };
    }

    static create(options: ICreateWorkbenchOptions): WorkbenchModel {
        return new WorkbenchModel({
            id: crypto.randomUUID(),
            name: options.name
        });
    }

    protected getValidation(): IModelValidation<IWorkbench, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}