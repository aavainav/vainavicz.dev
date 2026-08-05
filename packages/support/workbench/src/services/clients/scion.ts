import { IExtractResponse, IScionRemoteGatewayClient } from "@api/scion";
import { createService, Transient } from "@shrub/core";

export const IScionClientService = createService<IScionClientService>("workbench-scion-client-service");

export interface IScionClientService {
    /** Extract/search for a ticket in the SCION system. */
    extract: (masterRecordNumber: string) => Promise<IExtractResult>;
}

export interface IExtractResult {
    readonly success: string;
    // TODO: transform into a common data object.
    readonly result?: IExtractResponse;
    readonly error?: string;
}

@Transient
export class ScionClientService implements IScionClientService {
    constructor(
        @IScionRemoteGatewayClient private readonly clientService: IScionRemoteGatewayClient) {
    }

    async extract(masterRecordNumber: string): Promise<any> {
        // TODO: handle attachments
        const response = await this.clientService.extract({ masterRecordNumber: masterRecordNumber, excludeAttachments: true });

        if (response.errors) {
            return { success: false, error: response.errors };
        }

        return { success: true, result: response };
    }
}