import * as zod from "zod";
import { createValidation, IModel, IModelValidation, Model } from "@common/model";

export interface ILogin {
    readonly id: string;
    readonly name: string;
}

export interface ICreateLoginOptions {
    id?: string;
    name: string;
}

export interface ILoginModel extends IModel<ILogin>, ILogin {
    name: string;

    getSnapshot(): ILogin;
}

export class LoginModel extends Model<ILogin> implements ILoginModel {
    public name: string;

    constructor(options: ICreateLoginOptions) {
        super(options.id);

        this.name = options.name;
    }

    public getSnapshot(): ILogin {
        return {
            id: this.id,
            name: this.name
        };
    }

    static create(options: ICreateLoginOptions): LoginModel {
        return new LoginModel({
            id: crypto.randomUUID(),
            name: options.name
        });
    }

    protected getValidation(): IModelValidation<ILogin, this> {
        return createValidation(zod.object({
            id: zod.string().min(1, "ID is required."),
            name: zod.string().min(1, "Login name is required.")
        }));
    }
}