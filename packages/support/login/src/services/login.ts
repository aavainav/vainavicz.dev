import { IAgency, ILoginResponse, ResponseErrorMessage } from "@api/ethos";
import { createService, Singleton } from "@shrub/core";
import { IAuthenticationService, IEthosClientService, ILoginOptions, ILoginResult } from "@support/workbench";

export const ILoginService = createService<ILoginService>("workbench-login-service");

/** Defines the workbench login service. */
export interface ILoginService {
    /** The collection of agencies in a name/ori pair for the login page drop down. */
    readonly agencies: Array<Pick<IAgency, "name" | "ori">>;
    /** Loads a collection of agencies in a name/ori pair into the service to be used in the login page. */
    loadAgencies: () => Promise<void>;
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
    private readonly _agencies: Array<Pick<IAgency, "name" | "ori">> = [];

    constructor(
        @IAuthenticationService private readonly authentication: IAuthenticationService,
        @IEthosClientService private readonly clientService: IEthosClientService) {
    }

    get agencies(): Array<Pick<IAgency, "name" | "ori">> {
        return this._agencies;
    }

    public async loadAgencies(): Promise<void> {
        if (this._agencies.length > 0) {
            return;
        }

        const response = await this.clientService.getAgencies();

        if (!response.success || !response.result) {
            return;
        }

        this._agencies.push(...response.result);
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