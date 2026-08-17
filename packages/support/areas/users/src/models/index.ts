import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IUser {
    readonly id: string;
    readonly firstName: string;
}

export interface ICreateUserOptions {
    id?: string;
    firstName: string;
}

export interface IUserModel extends IModel<IUser>, IUser {
    firstName: string;

    getSnapshot(): IUser;
}

export class UserModel extends Model<IUser> implements IUserModel {
    firstName: string;

    constructor(options: ICreateUserOptions) {
        super(options.id);

        this.firstName = options.firstName;
    }

    public getSnapshot(): IUser {
        return {
            id: this.id,
            firstName: this.firstName
        };
    }

    static create(options: ICreateUserOptions): UserModel {
        return new UserModel({
            id: crypto.randomUUID(),
            firstName: options.firstName
        });
    }

    protected getValidation(): IModelValidation<IUser, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            firstName: zod.string().min(1, "The user's first name is required.")
        }));
    }
}