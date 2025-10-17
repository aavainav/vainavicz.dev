import { Definition } from "./definition";
import { Entity, EntityConstructor, IEntity } from "./entity";
import { FormDefinition } from "./form-definition";
import { IPage, PageModel } from "./page";
import { PageDefinition } from "./page-definition";

// Utility type to make all properties of a type mutable (non-readonly)
//type Mutable<T> = { -readonly[P in keyof T]: T[P] };

export type TFormType = "crash" | "citation" | "none";

export interface IForm {
    readonly id: string;
    readonly name: string;
    readonly description?: string;
    readonly type: TFormType;
    readonly version: string;
}

export interface IFormAttributes extends Omit<IForm, "id" | "revision"> {
}

export interface IFormModelAttributes extends IForm {
}

export interface IFormModel extends IEntity<IFormModelAttributes, PageDefinition<any>> {
    readonly id: string;
    readonly name: string;
    readonly description?: string;
    readonly version: string;
    readonly type: TFormType;

    readonly pages: IPage[];

    initialize(): Promise<void>;
}

export class FormModel extends Entity<IFormModelAttributes, PageDefinition<any>> implements IFormModel {
    public name: string;
    public description?: string;
    public version: string = "1.0.0";
    public type: TFormType = "none";
    public pages: IPage[] = [];

    constructor() {
        super(crypto.randomUUID());
    }

    public async initialize(): Promise<void> {
        // Initialization logic if needed
    }

    public get<TPage extends PageModel>(pageDefinition: PageDefinition<TPage>): TPage {
        return super.get<TPage>(pageDefinition);
    }

    public getDefinition(): FormDefinition<FormModel> {
        if (this.definition instanceof FormDefinition) {
            return this.definition;
        }

        throw new Error("Definition is not a FormDefinition<FormModel>");
    }

    public static registerDefinition<TDefinition extends Definition<any>>(ctor: EntityConstructor<IEntity>, definition: TDefinition): void {
        Entity.registerDefinition(ctor, definition);
    }
}