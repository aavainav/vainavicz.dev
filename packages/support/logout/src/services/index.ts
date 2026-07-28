import { createService, Singleton } from "@shrub/core";
import { IEthosClientService } from "@support/workbench";

export const ILogoutService = createService<ILogoutService>("workbench-logout-service");

export interface ILogoutService {
    /** The logout of the ethos system operation. */
    logout: () => Promise<ILogoutResult>;
}

/** The result of logging out of the ethos system. */
export interface ILogoutResult {
    readonly success: boolean;
    readonly error?: string;
}

@Singleton
export class LogoutService implements ILogoutService {
    constructor(
        @IEthosClientService private readonly ethosClient: IEthosClientService) { 
    }

    async logout(): Promise<ILogoutResult> {
        const response = await this.ethosClient.logout();

        if (response.success) {
            return { success: true };
        }

        return { success: false, error: response.error };
    }
}