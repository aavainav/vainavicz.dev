import { Definition } from "./definition";
import { Entity, IEntity } from "./entity";
import { FormDefinition } from "./form-definition";
import { PageModel } from "./page";
import { PageCollection } from "./page-collection";
import { PageDefinition } from "./page-definition";

export type FormModelConstructor<TForm extends FormModel = FormModel> = new () => TForm;
export type TFormType = "crash" | "citation" | "none";

export interface IForm {
    readonly name: string;
    readonly description?: string;
    readonly type: TFormType;
    readonly version: string;
}

export interface IFormModel extends IEntity<PageDefinition> {
    readonly name: string;
    readonly description?: string;
    readonly version: string;
    readonly type: TFormType;

    initialize(): Promise<void>;
}

export class FormModel extends Entity<PageDefinition> implements IFormModel {
    public name: string;
    public description?: string;
    public version: string = "";
    public type: TFormType = "none";
    
    public async initialize(): Promise<void> {
        this.getDefinitions().forEach(definition => {
            if (definition instanceof PageDefinition) {
                const page = definition.createPage(this);

                //page.initialize();
                this.addPage(page);
            }
        });
    }

    public addPage(page: PageModel): void {
        const pageCollection = this.get<PageCollection>(this.definition);
        pageCollection.add(page);
    }

    public get<TValue>(pageDefinition: PageDefinition): TValue {
        return super.get<TValue>(pageDefinition);
    }

    // Helper method to get the FormDefinition associated with this FormModel
    public getDefinition(): FormDefinition<FormModel> {
        if (this.definition instanceof FormDefinition) {
            return this.definition;
        }

        throw new Error("Definition is not a FormDefinition<FormModel>");
    }

    public static registerDefinition<TDefinition extends Definition>(ctor: FormModelConstructor<FormModel>, definition: TDefinition): void {
        Entity.registerDefinition(ctor, definition);
    }
}