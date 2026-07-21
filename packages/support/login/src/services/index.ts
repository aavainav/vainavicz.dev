import { createService, Singleton } from "@shrub/core";

export const ILoginService = createService<ILoginService>("login-service");

export interface ILoginService {

}

@Singleton
export class LoginService implements ILoginService {
}