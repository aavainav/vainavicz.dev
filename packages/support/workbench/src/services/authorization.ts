import { createService, Transient } from "@shrub/core";

export const IAuthorizationService = createService<IAuthorizationService>("workbench-authorization-service");

export interface IAuthorizationService {
}

@Transient
export class AuthorizationService implements IAuthorizationService {

}