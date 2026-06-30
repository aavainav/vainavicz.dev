import { createOptions } from "@shrub/core";

export const IWorkbenchOptions = createOptions<IWorkbenchOptions>("workbench-module-options", {
    apiUrl: ""
});

/** Defines the options for the workbench. */
export interface IWorkbenchOptions {
    /** The base url for the applications api. */
    readonly apiUrl: string;
}