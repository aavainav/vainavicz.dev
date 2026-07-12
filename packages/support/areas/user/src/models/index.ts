import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IUser {
    readonly id: string;
    readonly name: string;
}

export interface ICreateUserOptions {
    id?: string;
    name: string;
}

export interface IUserModel extends IModel<IUser>, IUser {
    name: string;

    getSnapshot(): IUser;
}

export class UserModel extends Model<IUser> implements IUserModel {
    public name: string;

    constructor(options: ICreateUserOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): IUser {
        return {
            id: this.id,
            name: this.name
        };
    }

    static create(options: ICreateUserOptions): UserModel {
        return new UserModel({
            id: crypto.randomUUID(),
            name: options.name
        });
    }

    protected getValidation(): IModelValidation<IUser, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Agency name is required.")
        }));
    }
}