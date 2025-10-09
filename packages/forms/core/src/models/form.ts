import { Entity, IEntity } from "./entity";
import { IPage } from "./page";

// Utility type to make all properties of a type mutable (non-readonly)
//type Mutable<T> = { -readonly[P in keyof T]: T[P] };

export interface IForm {
    readonly id: string;
    readonly name: string;
    readonly description?: string;
    readonly pages: IPage[];
}

export interface IFormAttributes extends Omit<IForm, "id" | "revision"> {
}

export interface IFormModelAttributes extends IForm {
}

export interface IFormModel extends IEntity<IFormModelAttributes> {
    readonly id: string;
    readonly name: string;
    readonly description?: string;
    readonly pages: IPage[];
}

export class FormModel extends Entity<IFormModelAttributes> implements IFormModel {
    public id: string;
    public name: string;
    public description?: string;
    public pages: IPage[] = [];

    constructor(form: IForm) {
        super(form.id || crypto.randomUUID());

        this.id = form.id;
        this.name = form.name;
        this.description = form.description;
    }
}