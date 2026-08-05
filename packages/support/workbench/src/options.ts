import { createOptions } from "@shrub/core";

export const IWorkbenchOptions = createOptions<IWorkbenchOptions>("workbench-module-options", {
    ethosUrl: import.meta.env.VITE_ETHOS_API_URL,
    scionUrl: import.meta.env.VITE_SCION_API_URL,
    sessionStateKey: "session_state"
});

/** Defines the options for the workbench. */
export interface IWorkbenchOptions {
    /** The url for the ethos api. */
    readonly ethosUrl: string;
    /** The url for the scion api. */
    readonly scionUrl: string;
    /** The name of the key containing the user session state. */
    readonly sessionStateKey: string;
}