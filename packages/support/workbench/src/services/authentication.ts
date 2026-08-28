import { verifyToken } from "@common/jwt";
import { createService, Transient } from "@shrub/core";

import { IEthosClientService } from "./clients";
import { ISessionService } from "./session";

export const IAuthenticationService = createService<IAuthenticationService>("workbench-authentication-service");

/** The authentication service. */
export interface IAuthenticationService {
    /** Authenticates with the ethos system and stores the token in session storage. */
    authenticate: (options: IAuthenticationOptions) => Promise<IAuthenticationResult>;
}

export interface IAuthenticationOptions {
    readonly agencyOri: string;
    readonly username: string;
    readonly password: string;
}

export interface IAuthenticationResult {
    readonly success: boolean;
    readonly error?: string;
}

@Transient
export class AuthenticationService implements IAuthenticationService {
    constructor(
        @IEthosClientService private readonly ethosClient: IEthosClientService, 
        @ISessionService private readonly sessionService: ISessionService) {
    }

    public async authenticate(options: IAuthenticationOptions): Promise<IAuthenticationResult> {
        const response = await this.ethosClient.login({ agencyOri: options.agencyOri, username: options.username, password: options.password });

        if (!response.success && response.error) {
            return { success: false, error: response.error };
        }

        if (response.result === undefined) {
            return { success: false, error: "There was an issue authenticating with the ethos system." };
        }

        // Login was successful, verify and store the token in the session storage.
        const verifyResponse = await verifyToken(response.result.token);

        if (verifyResponse.error) {
            return { success: false, error: `There was an issue verifying the jwt token: ${verifyResponse.error}` };
        }
        
        await this.sessionService.createSession({
            id: crypto.randomUUID(),
            accessToken: response.result.token,
            refreshToken: response.result.refreshToken,
            applicationId: response.result.applicationId,
            userId: response.result.id,
            agencyOri: response.result.agency.ori,
            agencyName: response.result.agency.name,
            email: response.result.email,
            firstName: response.result.firstName,
            middleName: "",
            lastName: response.result.lastName,
            fullName: response.result.fullName,
            roleIds: response.result.roleIds,
        });

        return { success: true };
    }
}