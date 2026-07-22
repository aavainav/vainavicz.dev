import { createOptions } from "@shrub/core";

export const IReportOptions = createOptions<IReportOptions>("report-module-options", {
    scuttiesUsername: "",
    scuttiesPassword: "",
    scuttiesUrl: import.meta.env.VITE_SCUTTIES_API_URL,
    scionUrl: import.meta.env.VITE_SCION_API_URL,
    scionApiKey: "",
});

/** Defines the options for the report module. */
export interface IReportOptions {
    /** The SCUTTIES username. */
    readonly scuttiesUsername: string;
    /** The SCUTTIES password. */
    readonly scuttiesPassword: string;
    /** The base url for the SCUTTIES webservice. */
    readonly scuttiesUrl: string;
    /** The base url for the SCION api. */
    readonly scionUrl: string;
    /** The api used to authenticate with SCION. */
    readonly scionApiKey: string;
}