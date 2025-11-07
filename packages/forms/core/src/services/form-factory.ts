import { Definition } from "../models/definition";
import { EntityConstructor, Entity } from "../models/entity";
import { FormModel, FormModelConstructor } from "../models/form";
import { ISchema, SchemaConstructor } from "../models/schema";
import { PageDefinition } from "../models/page-definition";
import { PageModel } from "../models/page";
//import { SectionModel } from "../models/section";
import { Mutable } from "../utilities/mutable";

export interface IFormFactory<TForm extends FormModel> {
    readonly name: string;
    readonly version: string;

    getName(): string;
    getVersion(): string;
    addPage<TPageDefinition extends PageDefinition>(form: FormModel): PageModel;
    //addSection(page: PageModel, sectionName: string): SectionModel;
    createForm(): TForm;
    registerSchema<TSchema extends ISchema>(ctor: SchemaConstructor<TSchema>): void;
}

/**
 * The `FormFactory` class is a generic factory for creating and managing forms
 * that extend the `FormModel` class. It provides methods for initializing forms,
 * managing their metadata (name and version), adding pages, and registering schemas.
 *
 * @template TForm - The type of the form that extends `FormModel`.
 * 
 * @implements IFormFactory<TForm>
 */
export  class FormFactory<TForm extends FormModel> implements IFormFactory<TForm> {
    readonly name: string;
    readonly version: string;

    private ctor: FormModelConstructor<TForm>;

    /**
     * Creates an instance of the form factory with the specified form model constructor.
     *
     * @param ctor - The constructor function for the form model of type `TForm`.
     */
    constructor(ctor: FormModelConstructor<TForm>) {
        this.ctor = ctor;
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
        (this as Mutable<FormFactory<TForm>>).name = name;
    }

    /**
     * Sets the version of the form factory.
     *
     * @param version - The version string to set for the form factory.
     */
    public setVersion(version: string): void {
        (this as Mutable<FormFactory<TForm>>).version = version;
    }

    public addPage<TPageDefinition extends PageDefinition>(form: TForm): PageModel {
        const pageDefinition = form.getDefinition<TPageDefinition>();
        if (!pageDefinition) {
            throw new Error(`PageDefinition not found in form definitions.`);
        }

        const page = this.createPage();
        form.addPage(page, pageDefinition);
 
        return page;
    }

    /* public addSection(page: PageModel, sectionName: string): SectionModel {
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
    public createForm(): TForm {
        const form: TForm = new this.ctor() as TForm;

        this.setName(form.name || "default-form-name");
        this.setVersion(form.version || "2000");

        form.initialize();
        
        return form;
    }

    /**
     * Registers a schema by creating an instance of the provided schema constructor
     * and associating it with the schema name in the `FormModel`.
     *
     * @template TSchema - The type of the schema that extends `ISchema`.
     * @param ctor - The constructor function for the schema to be registered.
     */
    public registerSchema<TSchema extends ISchema>(ctor: SchemaConstructor<TSchema>): void {
        const schema = new ctor() as TSchema;
        FormModel.registerSchema(schema.name, schema);
    }

    /* private add<TDefinition extends Definition, TChild>(parent: Entity<TDefinition>, child: TChild, name: string): TChild {
        const definition = parent.getDefinitionByName(name);
        if (!definition) {
            throw new Error(`Definition with name ${name} not found in entity definitions.`);
        }

        parent.set(<TDefinition>definition, child);
        return child;
    }  */

    private createPage(): PageModel {
        return this.create<PageModel>(); 
    }

    /* private createSection(): SectionModel {
        return this.create<SectionModel>();
    } */

    private create<TEntity extends Entity<Definition>>(): TEntity {
        return new (Object.getPrototypeOf(this).constructor as EntityConstructor<Definition>)() as TEntity;
    }
} 