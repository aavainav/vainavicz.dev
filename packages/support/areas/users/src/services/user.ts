import { createService, Singleton } from "@shrub/core";
//import { IEthosClientService } from "@support/workbench";

export const IUserService = createService<IUserService>("area-user-service");

export interface IUserService {
    /** Get the user details by user id. */
    getUser: (userId: number) => Promise<any>;
    /** Gets the full collection of users for the agency. */
    getUsers: () => Promise<Array<any>>;
}

@Singleton
export class UserService implements IUserService {
    //private readonly users: Map<number, any> = new Map<number, any>();

    async getUser(userId: number): Promise<any> {
    }

    async getUsers(): Promise<Array<any>> {
        return [];
    }
}