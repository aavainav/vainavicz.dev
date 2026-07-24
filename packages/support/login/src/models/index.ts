import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface ILogin {
    readonly id: string;
    readonly agency: string;
    readonly username: string;
    readonly password: string;
}

export interface ICreateLoginOptions {
    id?: string;
    agency?: string;
    username?: string;
    password?: string;
}

export interface ILoginModel extends IModel<ILogin>, ILogin {
    agency: string;
    username: string;
    password: string;

    getSnapshot(): ILogin;
}

/** Defines the login model, used to validate and login to the app. */
export class LoginModel extends Model<ILogin> implements ILoginModel {
    public agency: string;
    public username: string;
    public password: string;

    constructor(options: ICreateLoginOptions) {
        super(options.id);

        this.agency = options.agency ?? "";
        this.username = options.username ?? "";
        this.password = options.password ?? "";
    }

    public getSnapshot(): ILogin {
        return {
            id: this.id,
            agency: this.agency,
            username: this.username,
            password: this.password
        };
    }

    /** Gets a copy of the current instance of the login model. */
    public copy(changes?: Partial<LoginModel>): LoginModel {
        return LoginModel.create({
            ...this,
            ...changes
        });
    }

    static create(options?: ICreateLoginOptions): LoginModel {
        return new LoginModel({
            id: crypto.randomUUID(),
            agency: options?.agency,
            username: options?.username,
            password: options?.password
        });
    }

    protected getValidation(): IModelValidation<ILogin, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            agency: zod.string().min(1, "Agency is required."),
            username: zod.string().min(1, "Username is required."),
            password: zod.string().min(1, "Password agency is required.")
        }));
    }
}