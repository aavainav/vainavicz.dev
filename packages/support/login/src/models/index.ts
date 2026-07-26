import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface INameValue {
    readonly name: string;
    readonly value: string;
}

export interface ILogin {
    /** A unique identifier. */
    readonly id: string;
    /** The agency to log into. */
    readonly agency: INameValue;
    /** The username used to login. */
    readonly username: string;
    /** The password used to login. */
    readonly password: string;
}

export interface ICreateLoginOptions {
    id?: string;
    agency?: INameValue;
    username?: string;
    password?: string;
}

export interface ILoginModel extends IModel<ILogin>, ILogin {
    agency: INameValue;
    username: string;
    password: string;

    getSnapshot(): ILogin;
}

/** Defines the login model, used to validate and login to the app. */
export class LoginModel extends Model<ILogin> implements ILoginModel {
    public agency: INameValue;
    public username: string;
    public password: string;

    constructor(options: ICreateLoginOptions) {
        super(options.id);

        this.agency = options.agency ?? { name: "", value: "" };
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
        // Regular expression breakdown:
        // ^[A-Za-z]{2} -> Must start with exactly 2 letters (case-insensitive)
        // \d{7}$       -> Must end with exactly 7 digits
        const agencyFormatRegex = /^[A-Za-z]{2}\d{7}$/;

        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            agency: zod.object({
                //name: zod.string().min(1, { message: "Name cannot be empty" }),
                value: zod
                    .string()
                    .min(1, { message: "Value cannot be empty" })
                    .regex(agencyFormatRegex, { 
                        message: "Format must be 2 letters followed by 7 digits (e.g., AB3999999)" 
                    }),
            }),
            username: zod.string().min(1, "Username is required."),
            password: zod.string().min(1, "Password agency is required.")
        }));
    }
}