import { createService, Singleton } from "@shrub/core";

export const IWorkbenchService = createService<IWorkbenchService>("support-workbench-service");

export interface IWorkbenchService {

}

@Singleton
export class WorkbenchService implements IWorkbenchService {
}