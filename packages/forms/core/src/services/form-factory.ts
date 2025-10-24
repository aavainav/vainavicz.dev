//import { Definition } from "../models/definition";
//import { EntityConstructor, Entity } from "../models/entity";
import { FormModel, FormModelConstructor } from "../models/form";
//import { PageDefinition } from "../models/page-definition";
//import { PageModel } from "../models/page";
//import { SectionModel } from "../models/section";
import { Mutable } from "../utilities/mutable";

export interface IFormFactory<TForm extends FormModel> {
    readonly name: string;
    readonly version: string;

    getFormName(): string;
    getFormVersion(): string;
    //addPage<TPageDefinition extends PageDefinition>(form: FormModel): PageModel;
    //addSection(page: PageModel, sectionName: string): SectionModel;
    createForm(): FormModel;
}

export class FormFactory<TForm extends FormModel> implements IFormFactory<TForm> {
    readonly name: string;
    readonly version: string;

    private ctor?: FormModelConstructor<TForm>;
 
    constructor(ctor?: FormModelConstructor<TForm>) {
        this.ctor = ctor ?? undefined;
    }

    public getFormName(): string {
        return this.name;
    }

    public getFormVersion(): string {
        return this.version;
    }

    public setName(name: string): void {
        (this as Mutable<FormFactory<TForm>>).name = name;
    }

    public setVersion(version: string): void {
        (this as Mutable<FormFactory<TForm>>).version = version;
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

    public createForm(): FormModel {
        if (!this.ctor) {
            throw new Error("Form constructor is not defined. Cannot create form instance.");
        }

        const form: FormModel = new this.ctor() as FormModel;

        this.setName(form.name || "default-form-name");
        this.setVersion(form.version || "2000");

        form.initialize();

        return form;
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