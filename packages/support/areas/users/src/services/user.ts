import { IUser } from "@api/ethos";
import { createService, Singleton } from "@shrub/core";
import { IEthosClientService } from "@support/workbench";

export const IUserService = createService<IUserService>("area-user-service");

export interface IUserService {
    /** Get the user details by user id. */
    getUser: (userId: number) => Promise<IUser>;
    /** Gets the full collection of users for the agency. */
    getUsers: () => Promise<Array<IUser>>;
}

@Singleton
export class UserService implements IUserService {
    private readonly users: Map<number, IUser> = new Map<number, IUser>();

    constructor(
        @IEthosClientService private readonly clientService: IEthosClientService) {
    }

    async getUser(userId: number): Promise<IUser> {
        const cachedUsers = this.users.get(userId);
        if (cachedUsers) {
            return cachedUsers;
        }

        const response = await this.clientService.getUser(userId);

        if (!response.success) {
            throw new Error(`There was an error fetching user id: ${userId}. The following error was returned: ${response.error}`);
        }

        if (!response.result) {
            throw new Error(`Form configuration id: ${userId} returned successfully but contained no result data.`);
        }

        const user = response.result;
        this.users.set(userId, user);

        return user;
    }

    async getUsers(): Promise<Array<IUser>> {
        const response = await this.clientService.getUsers();

        if (!response.success) {
            throw new Error(`The following error occurred while fetching users: ${response.error}`);
        }

        if (!response.result) {
            return [];
        }

        const users = response.result;
        users.forEach(user => this.users.set(user.id, user));

        return users;
    }
}