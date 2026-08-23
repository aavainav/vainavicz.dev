import { IAgency, ILoginResponse, ResponseErrorMessage } from "@api/ethos";
import { createService, Singleton } from "@shrub/core";
import { IAuthenticationService, IEthosClientService, ILoginOptions, ILoginResult } from "@support/workbench";

export const ILoginService = createService<ILoginService>("workbench-login-service");

/** Defines the workbench login service. */
export interface ILoginService {
    /** Gets a list of agencies with their ori. */
    getAgencies: () => Promise<Array<Pick<IAgency, "name" | "ori">>>;
    /** Login into the workbench. */
    login: (options: ILoginOptions) => Promise<ILoginResult<ILoginResponse>>;
}

const errorMessages: Record<ResponseErrorMessage, string> = {
    [ResponseErrorMessage.accountDisabled]: "This account has been disabled and can no longer be accessed.",
    [ResponseErrorMessage.accountLocked]: "Your account is locked. Please try again later.",
    [ResponseErrorMessage.invalidLoginInfo]: "Check your username and password and try again.",
    [ResponseErrorMessage.passwordResetRequired]: "You must reset your password before logging in.",
};

@Singleton
export class LoginService implements ILoginService {
    constructor(
        @IAuthenticationService private readonly authentication: IAuthenticationService,
        @IEthosClientService private readonly ethosClient: IEthosClientService) { 
    }

    public async getAgencies(): Promise<Array<Pick<IAgency, "name" | "ori">>> {
        return this.ethosClient.getAgencies()
            .then((response) => {
                if (!response.success || !response.result) {
                    return [];
                }

                return response.result;
            });
    }

    public async login(options: ILoginOptions): Promise<ILoginResult<ILoginResponse>> {
        const result = await this.authentication.authenticate(options);

        if (result.error) {
            const errorMessage = errorMessages[<ResponseErrorMessage>result.error] 
                ?? "An unexpected error occurred. Please try again.";

            return {
                success: false,
                error: errorMessage
            };
        }

        return { success: true };
    }
}