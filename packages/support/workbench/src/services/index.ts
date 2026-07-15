import { createService, Singleton } from "@shrub/core";

//type Mutable<T> = { -readonly [P in keyof T]: T[P] };

export const IWorkbenchService = createService<IWorkbenchService>("area-workbench-service");

export interface IWorkbenchService {

}

@Singleton
export class WorkbenchService implements IWorkbenchService {
}