import { ILoginResponse } from "@api/ethos";
import { createService, Singleton } from "@shrub/core";
import { IEthosClientService, ILoginOptions, ILoginResult } from "@support/workbench";

export const ILoginService = createService<ILoginService>("login-service");

export interface ILoginService {
    readonly login: (options: ILoginOptions) => Promise<ILoginResult<ILoginResponse>>;
}

@Singleton
export class LoginService implements ILoginService {
    constructor(@IEthosClientService private readonly ethosClient: IEthosClientService) { 
    }

    public async login(options: ILoginOptions): Promise<ILoginResult<ILoginResponse>> {
        return this.ethosClient.login(options);
    }
}