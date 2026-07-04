import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface IUser {
    /** The unique identifier for the User model. */
    readonly id: string;
}

export interface ICreateUserOptions {
    id?: string;
}

export interface IUserModel extends IModel<IUser>, IUser {
    reportIdentifier: string;
    getSnapshot(): IUser;
}

export class UserModel extends Model<IUser> implements IUserModel {
    public reportIdentifier: string;

    constructor(options: ICreateUserOptions) {
        super(options.id);

    }

    public getSnapshot(): IUser {
        return {
            id: this.id
        };
    }

    static create(options: ICreateUserOptions): UserModel {
        return new UserModel({
            id: options.id ?? crypto.randomUUID()
        });
    }

    protected getValidation(): IModelValidation<IUser, this> {
        return createValidation(zod.object({
            id: zod.string(),
            reportIdentifier: zod.string().min(1, "Report identifier is required.")
        }));
    }
}