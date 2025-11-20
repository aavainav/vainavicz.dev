import { Definition } from "../models/definition";
import { EntityConstructor, Entity } from "../models/entity";
import { FormModel, FormModelConstructor } from "../models/form";
import { PageDefinition } from "../models/page-definition";
import { PageModel, PageModelConstructor } from "../models/page";
//import { SectionModel } from "../models/section";

export type FormFactoryConstructor<TForm extends FormModel> = new () => FormFactory<TForm>;

export interface IFormFactory<TForm extends FormModel> {
    readonly name: string;
    readonly version: string;

    getName(): string;
    getVersion(): string;
    getPageTypes(): Map<string, PageModelConstructor<PageModel>>;
    //addPage<TPageDefinition extends PageDefinition>(form: FormModel): PageModel;
    //addSection(page: PageModel, sectionName: string): SectionModel;
    createForm(): Promise<TForm>;
}

/**
 * The `FormFactory` class is an abstract generic factory for creating and managing forms
 * that extend the `FormModel` class. It provides methods for initializing forms,
 * managing their metadata (name and version), adding pages, and registering schemas.
 *
 * @template TForm - The type of the form that extends `FormModel`.
 * 
 * @implements IFormFactory<TForm>
 */
export abstract class FormFactory<TForm extends FormModel> implements IFormFactory<TForm> {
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
    public abstract getName(): string;

    /**
     * Retrieves the version of the form.
     *
     * @returns {string} The version of the form as a string.
     */
    public abstract getVersion(): string;

    /**
     * Retrieves a map of page types, where each key is a string identifier
     * and the value is a constructor for a specific page model.
     *
     * @returns A `Map` object containing string keys representing page type identifiers
     * and their corresponding `PageModelConstructor` values.
     */
    public abstract getPageTypes(): Map<string, PageModelConstructor<PageModel>>;

    /**
     * Adds a new page to the specified form using the provided page definition.
     *
     * @template TPageDefinition - The type of the page definition, extending `PageDefinition`.
     * @param form - The form to which the page will be added.
     * @returns The newly created and initialized `PageModel` instance.
     * @throws {Error} If the page definition is not found in the form definitions.
     */
    public addPage<TPage extends PageModel, TPageDefinition extends PageDefinition>(form: TForm): TPage {
        const pageDefinition = form.getDefinition<TPageDefinition>();
        if (!pageDefinition) {
            throw new Error(`PageDefinition not found in form definitions.`);
        }

        const page = this.createPage();
        form.addPage(page, pageDefinition);
 
        return <TPage>page;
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
    public async createForm(): Promise<TForm> {
        const form: TForm = new this.ctor() as TForm;

        await form.initialize();
        
        return form;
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