import { createOptions } from "@shrub/core";

export const IWorkbenchOptions = createOptions<IWorkbenchOptions>("workbench-module-options", {
    ethosUrl: import.meta.env.VITE_ETHOS_API_URL
});

/** Defines the options for the workbench. */
export interface IWorkbenchOptions {
    /** The base url for the ethos api. */
    readonly ethosUrl: string;
}