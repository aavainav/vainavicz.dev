import { IUser } from "@api/ethos";
import { createService, Singleton } from "@shrub/core";
import { IEthosClientService, ISessionService } from "@support/workbench";

import { UserModel } from "../models";

export type Mutable<T> = { -readonly [P in keyof T]: T[P] };

export const IUserService = createService<IUserService>("area-user-service");

export interface IUserService {
    /** Gets the current user model. */
    readonly user: UserModel;
    /** Get the user details by user id. */
    getUser: (userId: number) => Promise<UserModel>;
    /** Gets the full collection of users for the agency. */
    getUsers: () => Promise<Array<IUser>>;
    /** Saves the new or current users details. */
    saveUser: (user: IUser) => Promise<boolean>;
    /** Sets the user from the current state. */
    setUser: (user: UserModel) => void;
}

@Singleton
export class UserService implements IUserService {
    private readonly users: Map<number, IUser> = new Map<number, IUser>();
    private readonly _user: UserModel;

    constructor(
        @IEthosClientService private readonly clientService: IEthosClientService,
        @ISessionService private readonly sessionService: ISessionService) {

            this.sessionService.onSessionChanged(() => {
                if (!this.sessionService.currentSession) {
                    this.users.clear();
                }
            });

    }
    get user(): UserModel {
        return this._user;
    }

    async getUser(userId: number): Promise<UserModel> {
        if (this._user) return this._user;

        const cachedUser = this.users.get(userId);
        if (cachedUser) {
            this.createModel(cachedUser);
            return this._user;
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

        this.createModel(user);

        return this._user;
    }

    async getUsers(): Promise<Array<IUser>> {
        if (this.users.size > 0) {
            return [...this.users.values()];
        }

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

    async saveUser(user: IUser): Promise<boolean> {
        const response = await this.clientService.saveUser({
            user: user,
            sendEthosTemporaryPassword: false
        });

        return response.success;
    }

    setUser(user: UserModel) {
        (<Mutable<UserModel>>this._user) = user;
    }

    private createModel(user: IUser): void {
        (<Mutable<UserModel>>this._user) = UserModel.create({ 
            additionalInfo: user.additionalInfo,
            agencies: user.agencies,
            badgeId: user.badgeId,
            disabled: user.disabled,
            email: user.email,
            externalUserId: user.externalUserId,
            firstName: user.firstName,
            fullName: user.fullName,
            lastName: user.lastName,
            officerId: user.officerId,
            phone: user.phone,
            roles: user.roles,
            status: user.status,
            userName: user.userName
        });
    }
}