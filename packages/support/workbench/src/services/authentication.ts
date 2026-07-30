import { IEthosRemoteGatewayClient, LoginStatus } from "@api/ethos";
import { verifyToken } from "@common/jwt";
import { createService, Transient } from "@shrub/core";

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
        @IEthosRemoteGatewayClient private readonly ethosClient: IEthosRemoteGatewayClient,
        @ISessionService private readonly sessionService: ISessionService) {
    }

    public async authenticate(options: IAuthenticationOptions): Promise<IAuthenticationResult> {
        const response = await this.ethosClient.login({ agencyOri: options.agencyOri, userName: options.username, password: options.password });

        if (response.loginStatus === LoginStatus.error) {
            return { success: false, error: "There was an issue authenticating with the ethos system." };
        }

        // Login was successful, verify and store the token in the session storage.
        const verifyResponse = await verifyToken(response.token);

        if (verifyResponse.error) {
            return { success: false, error: `There was an issue verifying the jwt token: ${verifyResponse.error}` };
        }
        
        await this.sessionService.createSession({
            id: crypto.randomUUID(),
            accessToken: response.token,
            refreshToken: response.refreshToken,
            applicationId: response.applicationId,
            userId: response.id,
            agencyOri: response.agency.ori,
            email: response.email,
            firstName: response.firstName,
            middleName: "",
            lastName: response.lastName,
            roleIds: response.roleIds,
        });

        return { success: true };
    }
}