import { IAgency, ILoginResponse } from "@api/ethos";
import { createService, Singleton } from "@shrub/core";
import { IAuthenticationService, IEthosClientService, ILoginOptions, ILoginResult } from "@support/workbench";

export const ILoginService = createService<ILoginService>("workbench-login-service");

export interface ILoginService {
    getAgencies: () => Promise<Array<Pick<IAgency, "name" | "ori">>>;
    login: (options: ILoginOptions) => Promise<ILoginResult<ILoginResponse>>;
}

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
        return this.authentication.authenticate(options)
    }
}