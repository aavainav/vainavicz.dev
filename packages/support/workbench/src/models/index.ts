import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@core/model";

export interface IWorkbench {
    readonly id: string;
    readonly name: string;
}

export interface IWorkbenchModel extends IModel<IWorkbench>, IWorkbench {
    name: string;

    getSnapshot(): IWorkbench;
}

export class WorkbenchModel extends Model<IWorkbench> implements IWorkbenchModel {
    public name: string;

    constructor(workbench: IWorkbench) {
        super(workbench.id);
        
        this.name = workbench.name;
    }

    public getSnapshot(): IWorkbench {
        return {
            id: this.id,
            name: this.name
        };
    }

    protected getValidation(): IModelValidation<IWorkbench, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}