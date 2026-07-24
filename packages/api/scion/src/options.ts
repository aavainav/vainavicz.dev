import { createOptions } from "@shrub/core";

export const IScionClientOptions = createOptions<IScionClientOptions>("api-scion-request-client-options", {
    apiUrl: import.meta.env.VITE_SCION_API_URL
});

/** Defines the options for the scion request client. */
export interface IScionClientOptions {
    /** The base url for the Scion api. */
    readonly apiUrl: string;
}