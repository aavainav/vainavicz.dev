//import { Definition } from "../models/definition";
//import { EntityConstructor, Entity } from "../models/entity";
import { FormModel, FormModelConstructor } from "../models/form";
import { FormDefinition, FormDefinitionConstructor } from "../models/form-definition";
//import { PageDefinition } from "../models/page-definition";
//import { PageModel } from "../models/page";
//import { SectionModel } from "../models/section";
import { Mutable } from "../utilities/mutable";

export interface IFormPackage<TForm, TDefinition> {
    readonly form: TForm;
    readonly definition: TDefinition;
}

export interface IFormFactory<TForm extends FormModel, TDefinition extends FormDefinition> {
    readonly name: string;
    readonly version: string;

    getName(): string;
    getVersion(): string;
    //addPage<TPageDefinition extends PageDefinition>(form: FormModel): PageModel;
    //addSection(page: PageModel, sectionName: string): SectionModel;
    createForm(): IFormPackage<TForm, TDefinition>;
}

/**
 * A generic factory class for creating and managing form instances.
 * 
 * The `FormFactory` class provides methods to create, initialize, and manage
 * forms of type `TForm` based on a given form definition of type `TDefinition`.
 * It supports setting and retrieving metadata such as the form's name and version.
 * 
 * @template TForm - The type of the form model that this factory creates.
 * @template TDefinition - The type of the form definition associated with the form model.
 * 
 * @implements {IFormFactory<TForm>}
 */
export  class FormFactory<TForm extends FormModel, TDefinition extends FormDefinition> implements IFormFactory<TForm, TDefinition> {
    readonly name: string;
    readonly version: string;

    private ctor: FormModelConstructor<TForm>;
    private definitionCtor: FormDefinitionConstructor<TForm, TDefinition>;
 
    constructor(ctor: FormModelConstructor<TForm>, definitionCtor: FormDefinitionConstructor<TForm, TDefinition>) {
        this.ctor = ctor;
        this.definitionCtor = definitionCtor;
    }

    /**
     * Retrieves the name of the form factory.
     *
     * @returns {string} The name of the form factory.
     */
    public getName(): string {
        return this.name;
    }

    /**
     * Retrieves the version of the form.
     *
     * @returns {string} The version of the form as a string.
     */
    public getVersion(): string {
        return this.version;
    }

    /**
     * Sets the name of the form factory.
     *
     * @param name - The new name to assign to the form factory.
     */
    public setName(name: string): void {
        (this as Mutable<FormFactory<TForm, TDefinition>>).name = name;
    }

    /**
     * Sets the version of the form factory.
     *
     * @param version - The version string to set for the form factory.
     */
    public setVersion(version: string): void {
        (this as Mutable<FormFactory<TForm, TDefinition>>).version = version;
    }

    /* public addPage<TPageDefinition extends PageDefinition>(form: FormModel): PageModel {
        const pageDefinition = form.getDefinition<TPageDefinition>();
        if (!pageDefinition) {
            throw new Error(`PageDefinition not found in form definitions.`);
        }

        const page = this.createPage();
        form.addPage(page, pageDefinition);

        return page;
    }

    public addSection(page: PageModel, sectionName: string): SectionModel {
        return this.add(page, this.createSection(), sectionName);
    } */

    /**
     * Creates and initializes a new form instance of type `TForm`.
     *
     * This method constructs a form definition using the provided `definitionCtor`
     * and a form instance using the provided `ctor`. It initializes the
     * form, and associates the form definition with the form.
     *
     * @returns {TForm} A fully initialized form instance.
     */
    public createForm(): IFormPackage<TForm, TDefinition> {
        const formDefinition: TDefinition = new this.definitionCtor("form-definition", this.ctor) as TDefinition;
        const form: TForm = new this.ctor() as TForm;

        this.setName(form.name || "default-form-name");
        this.setVersion(form.version || "2000");

        form.initialize();
        
        return { form: form, definition: formDefinition };
    }

    /* private add<TDefinition extends Definition, TChild>(parent: Entity<TDefinition>, child: TChild, name: string): TChild {
        const definition = parent.getDefinitionByName(name);
        if (!definition) {
            throw new Error(`Definition with name ${name} not found in entity definitions.`);
        }

        parent.set(definition, child);
        return child;
    }  */

    /* private createPage(): PageModel {
        return this.create<PageModel>(); 
    }

    private createSection(): SectionModel {
        return this.create<SectionModel>();
    } */

    /* private create<TEntity extends Entity<Definition>>(): TEntity {
        return new (Object.getPrototypeOf(this).constructor as EntityConstructor<Definition>)() as TEntity;
    } */
} 