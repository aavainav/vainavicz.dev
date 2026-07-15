import { createService, Singleton } from "@shrub/core";

export const IUserService = createService<IUserService>("area-user-service");

export interface IUserService {

}

@Singleton
export class UserService implements IUserService {
}