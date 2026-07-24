import { createOptions } from "@shrub/core";

export const IEthosClientOptions = createOptions<IEthosClientOptions>("api-ethos-request-client-options", {
    apiUrl: import.meta.env.VITE_ETHOS_API_URL
});

/** Defines the options for the ethos request client. */
export interface IEthosClientOptions {
    /** The base url for the ethos api. */
    readonly apiUrl: string;
}