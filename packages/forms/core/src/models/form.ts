import { Definition } from "./definition";
import { Entity, EntityConstructor, IEntity } from "./entity";
import { FieldModel, TValueType } from "./field";
import { FieldDefinition } from "./field-definition";
import { PageModel } from "./page";
import { PageCollection } from "./page-collection";
import { PageDefinition } from "./page-definition";
import type { SectionModel } from "./section";
import type { SectionDefinition } from "./section-definition";
import { ISchema } from "./schema";
import { RuleCollection } from "./validation/rule-collection";

export type FormModelConstructor<TForm extends FormModel> = new () => TForm;
export type FormType = "crash" | "citation" | "tow" | "none";

/** Defines the model properties of a form. */
export interface IForm {
    readonly name: string;
    readonly description?: string;
    readonly type: FormType;
    readonly version: string;
}

/** Defines the model of a form. */
export interface IFormModel extends IEntity<PageDefinition> {
    readonly name: string;
    readonly description?: string;
    readonly version: string;
    readonly type: FormType;

    initialize(): Promise<this>;
    addPage(page: PageModel, pageDefinition: PageDefinition): this;
    addRuleCollection(ruleCollection: RuleCollection): this;
    get<TPage>(pageDefinition: PageDefinition): TPage;
    getFirstField<TField extends FieldModel<TValueType>>(fieldDefinition: FieldDefinition<TField>): TField;
    getFields<TField extends FieldModel<TValueType>>(fieldDefinition: FieldDefinition<TField>): Map<PageModel, Array<TField>>;
    getPages(): Array<PageModel>;
    getRuleCollection(): RuleCollection;
    removePage(index: number, pageDefinition: PageDefinition): this;
    clean(): this;
    dispose(): void;
}

/** Represents a form model that manages pages and their definitions within a form. */
export class FormModel extends Entity<PageDefinition> implements IFormModel {
    public readonly name: string;
    public readonly description?: string;
    public readonly version: string;
    public readonly type: FormType;

    private static readonly schema: Map<Function, ISchema> = new Map<Function, ISchema>();

    public async initialize(): Promise<this> {
        let form = this;

        for (const pageDefinition of form.getChildDefinitions()) {
            const page = await pageDefinition.createPage(form).initialize();
            form = form.addPage(page, pageDefinition);
        }

        return form;
    }

    public addPage(page: PageModel, pageDefinition: PageDefinition): this {
        const pageCollection = this.get<PageCollection>(pageDefinition);
        if (!pageCollection) {
            throw new Error("A page collection for the specified page definition does not exist.");
        }

        return this.set(pageDefinition, pageCollection.add(page));
    }

    public addRuleCollection(ruleCollection: RuleCollection): this {
        // TODO: reintroduce a rules-manager service once the React app defines one; this is currently a no-op.
        return this;
    }

    public get<TPage>(pageDefinition: PageDefinition): TPage {
        return super.get<TPage>(pageDefinition);
    }

    public getFirstField<TField extends FieldModel<TValueType>>(fieldDefinition: FieldDefinition<TField>): TField {
        const firstField = this.getFields<TField>(fieldDefinition).values().next().value?.[0];

        if (!firstField) {
            throw new Error("No field could be found for the specified field definition.");
        }

        return firstField;
    }

    public getFields<TField extends FieldModel<TValueType>>(fieldDefinition: FieldDefinition<TField>): Map<PageModel, Array<TField>> {
        const fields: Map<PageModel, Array<TField>> = new Map<PageModel, Array<TField>>();

        const pageDefinition = fieldDefinition.getPageDefinition();
        const pageCollection = this.get<PageCollection>(pageDefinition);

        if (!pageCollection || pageCollection.pages.length === 0) {
            throw new Error(`Page collection is missing or empty for ${pageDefinition.name}.`);
        }

        this.getPages().forEach(page => {
            if (pageCollection.pages.includes(page)) {
                fields.set(page, page.getFields<TField>(fieldDefinition));
            }
        });

        return fields;
    }

    public getPages(): Array<PageModel> {
        const pages: Array<PageModel> = [];

        this.getChildDefinitions().forEach(definition => {
            this.get<PageCollection>(definition).pages.forEach(page => {
                pages.push(page);
            });
        });

        return pages;
    }

    public getRuleCollection(): RuleCollection {
        throw new Error("getRuleCollection() should be implemented in subclasses.");
    }

    public removePage(index: number, pageDefinition: PageDefinition): this {
        const pageCollection = this.get<PageCollection>(pageDefinition);
        if (!pageCollection) {
            throw new Error("A page collection for the specified page definition does not exist.");
        }

        return this.set(pageDefinition, pageCollection.remove(index));
    }

    public clean(): this {
        let form = this;

        form.getChildDefinitions().forEach(pageDefinition => {
            const pageCollection = form.get<PageCollection>(pageDefinition);

            const pages = pageCollection.getPages<PageModel>().map(page => {
                let updatedPage = page;

                pageDefinition.children.forEach(sectionDefinition => {
                    let section = updatedPage.get<SectionModel>(sectionDefinition as SectionDefinition);

                    sectionDefinition.children.forEach(fieldDefinition => {
                        if (fieldDefinition instanceof FieldDefinition) {
                            const field = section.get<FieldModel<TValueType>>(fieldDefinition);
                            section = section.set(fieldDefinition, field.setIsDirty(false));
                        }
                    });

                    updatedPage = updatedPage.set(sectionDefinition as SectionDefinition, section);
                });

                return updatedPage;
            });

            form = form.set(pageDefinition, new PageCollection(pages));
        });

        return form;
    }

    public dispose(): void {
        FormModel.schema.clear();
        Entity.clearDefinitionRegistry();
    }

    public static registerDefinition<TDefinition extends Definition>(ctor: EntityConstructor<TDefinition>, definition: Definition): void {
        Entity.registerDefinition(ctor, definition);
    }

    public static getSchema<TSchema extends ISchema>(ctor: Function): TSchema {
        const schema = FormModel.schema.get(ctor) as TSchema;
        if (!schema) {
            throw new Error(`A schema for the specified form model constructor does not exist.`);
        }

        return schema;
    }

    public static registerSchema(ctor: Function, schema: ISchema): void {
        FormModel.schema.set(ctor, schema);
    }
}
