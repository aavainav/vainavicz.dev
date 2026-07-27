import { createOptions } from "@shrub/core";

export const IWorkbenchOptions = createOptions<IWorkbenchOptions>("workbench-module-options", {
    sessionStateKey: "session_state"
});

/** Defines the options for the workbench. */
export interface IWorkbenchOptions {
    /** The name of the key containing the user session state. */
    readonly sessionStateKey: string;
}