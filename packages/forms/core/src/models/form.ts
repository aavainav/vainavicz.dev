import { Entity, IEntity } from "./entity";

// Utility type to make all properties of a type mutable (non-readonly)
//type Mutable<T> = { -readonly[P in keyof T]: T[P] };

export interface IForm {
    readonly id: string;
    readonly name: string;
    readonly description?: string;
}

export interface IFormAttributes extends Omit<IForm, "id" | "revision"> {
}

export interface IFormModelAttributes extends IForm {
}

export interface IFormModel extends IEntity<IFormModelAttributes> {
}

export class FormModel extends Entity<IFormModelAttributes> implements IFormModel {
    public id: string;
    public name: string;
    public description?: string;

    constructor(form: IForm) {
        super(form.id || crypto.randomUUID());

        this.id = form.id;
        this.name = form.name;
        this.description = form.description;
    }
}