import { Definition } from "./definition";
import { Entity, EntityConstructor, IEntity } from "./entity";
import { FieldModel, TValueType } from "./field";
import { FieldDefinition } from "./field-definition";
import { PageModel } from "./page";
import { PageCollection } from "./page-collection";
import { PageDefinition } from "./page-definition";
import { ISchema } from "./schema";
import { RuleCollection } from "./validation/rule-collection";
import { RulesManager } from "../services/rules-manager";

export type FormModelConstructor<TForm extends FormModel> = new () => TForm;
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
    readonly rulesManager: RulesManager;

    initialize(): Promise<void>;
    addPage(page: PageModel, pageDefinition: PageDefinition): void;
    removePage(page: PageModel, pageDefinition: PageDefinition): void;
    get<TPage>(pageDefinition: PageDefinition): TPage;
    addRuleCollection(ruleCollection: RuleCollection): void;
    getRulesManager(): RulesManager;
    getRuleCollection(): RuleCollection;
    clean(): void;
    dispose(): void;
}

/**
 * Represents a form model that extends the `Entity` class and provides functionality
 * for managing pages and their definitions within a form. This class is designed to
 * work with `PageDefinition` and `FormDefinition` to create and manage form structures.
 *
 * @template PageDefinition - The type of page definitions associated with this form.
 * @implements IFormModel - Interface that defines the structure of a form model.
 */
export class FormModel extends Entity<PageDefinition> implements IFormModel {
    public name: string;
    public description?: string;
    public version: string;
    public type: TFormType;

    public rulesManager: RulesManager = new RulesManager(this);

    private static readonly schema: Map<Symbol, ISchema> = new Map<Symbol, ISchema>();

    /**
     * Initializes the form by processing its definitions and creating pages
     * for any definitions that are instances of `PageDefinition`.
     * 
     * This method iterates through the form's definitions, and for each
     * `PageDefinition`, it creates a corresponding page and adds it to the form.
     * 
     * @returns A promise that resolves when the initialization process is complete.
     */
    public async initialize(): Promise<void> {
        this.getChildDefinitions().forEach(async definition => {
            if (definition instanceof PageDefinition) {
                const page = definition.createPage(this);

                this.addPage(page, definition);

                // Initialize the page after adding it to the form.
                await page.initialize();
            }
        });
    }

    /**
     * Adds a page to the specified page collection.
     *
     * @param page - The page to be added, represented as an instance of `PageModel`.
     * @param pageDefinition - The definition of the page collection where the page will be added.
     * @throws {Error} Throws an error if the page collection for the specified page definition does not exist.
     */
    public addPage(page: PageModel, pageDefinition: PageDefinition): void {
        const pageCollection = this.get<PageCollection>(pageDefinition);
        if (!pageCollection) {
            throw new Error("A page collection for the specified page definition does not exist.");
        }

        pageCollection.add(page);
    }

    /**
     * Removes a page from the specified page collection.
     *
     * @param page - The page to be removed, represented as an instance of `PageModel`.
     * @param pageDefinition - The definition of the page collection from which the page will be removed.
     * @throws {Error} Throws an error if the page collection for the specified page definition does not exist.
     */
    public removePage(page: PageModel, pageDefinition: PageDefinition): void {
        const pageCollection = this.get<PageCollection>(pageDefinition);
        if (!pageCollection) {
            throw new Error("A page collection for the specified page definition does not exist.");
        }

        pageCollection.remove(page);
    }

    /**
     * Retrieves a value of the specified type associated with the given page definition.
     *
     * @typeParam TValue - The type of the value to retrieve.
     * @param pageDefinition - The definition of the page for which the value is being retrieved.
     * @returns The value of the specified type associated with the given page definition.
     */
    public get<TPage>(pageDefinition: PageDefinition): TPage {
        return super.get<TPage>(pageDefinition);
    }

    /**
     * Retrieves the first field that matches the specified field definition.
     *
     * @template TField - The type of the field model that extends `FieldModel<TValueType>`.
     * @param fieldDefinition - The definition of the field to search for.
     * @returns The first field that matches the specified field definition.
     * @throws {Error} If no field matching the specified definition is found.
     */
    public getFirstField<TField extends FieldModel<TValueType>>(fieldDefinition: FieldDefinition<TField>): TField {
        const firstField = this.getFields<TField>(fieldDefinition).values().next().value?.[0];

        if (!firstField) {
            throw new Error("No field could be found for the specified field definition.");
        }

        return firstField;
    }

    /**
     * Retrieves a map of pages and their corresponding fields based on the provided field definition.
     *
     * @template TField - The type of the field model, extending `FieldModel<TValueType>`.
     * @param fieldDefinition - The definition of the field to retrieve, which includes the page definition.
     * @returns A map where the keys are `PageModel` instances and the values are arrays of fields (`TField`) 
     *          that match the provided field definition.
     */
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

    /**
     * Retrieves an array of `PageModel` instances by iterating through the
     * definitions and extracting pages from `PageDefinition` objects.
     *
     * @returns {Array<PageModel>} An array of `PageModel` instances representing
     * the pages defined in the form.
     */
    public getPages(): Array<PageModel> {
        const pages: Array<PageModel> = [];

        this.getChildDefinitions().forEach(definition => {
            if (definition instanceof PageDefinition) {
                this.get<PageCollection>(definition).pages.forEach(page => {
                    pages.push(page);
                });
            }
        });

        return pages;
    }

    /**
     * Adds a collection of rules to the rules manager.
     *
     * @param ruleCollection - The collection of rules to be added.
     */
    public addRuleCollection(ruleCollection: RuleCollection): void {
        this.rulesManager.addRuleCollection(ruleCollection);
    }

    /**
     * Retrieves the instance of the `RulesManager` associated with this form.
     * The `RulesManager` is responsible for managing and validating the rules
     * applied to the form fields.
     *
     * @returns {RulesManager} The `RulesManager` instance for this form.
     */
    public getRulesManager(): RulesManager {
        return this.rulesManager;
    }

    /**
     * Retrieves the collection of rules associated with this form.
     *
     * @returns {RuleCollection} The collection of rules.
     */
    public getRuleCollection(): RuleCollection {
        throw new Error("getRuleCollection() should be implemented in subclasses.");
    }

    /**
     * Cleans the form by resetting all fields to their initial state.
     */
    public clean(): void {
        this.getChildDefinitions().forEach(definition => {
            definition.children.forEach(childDef => {
                childDef.children.forEach(fieldDef => {
                    if (fieldDef instanceof FieldDefinition) {
                        const fields = this.getFields<FieldModel<TValueType>>(fieldDef);
                        fields.forEach(fieldArray => {
                            fieldArray.forEach(field => field.isDirty = false);
                        });
                    }
                });
            });
        });
    }

    /**
     * Disposes of the current form model instance by performing cleanup operations.
     * 
     * This method removes the form model's schema entry from the global schema registry
     * and clears the entity definition registry to ensure no lingering references remain.
     */
    public dispose(): void {
        FormModel.schema.delete(Symbol(this.name));
        Entity.clearDefinitionRegistry(); 
    }

    /**
     * Registers a definition for a specific entity type.
     *
     * @template TDefinition - The type of the definition being registered.
     * @param ctor - The constructor of the entity for which the definition is being registered.
     * @param definition - The definition object that describes the entity.
     */
    public static registerDefinition<TDefinition extends Definition>(ctor: EntityConstructor<TDefinition>, definition: Definition): void {
        Entity.registerDefinition(ctor, definition);
    }

    /**
     * Retrieves the schema associated with the specified form model name.
     * 
     * @typeParam TSchema - The type of the schema to be retrieved.
     * @param name - The name of the form model whose schema is to be retrieved.
     * @returns The schema of the specified form model.
     * @throws {Error} If a schema for the specified form model does not exist.
     */
    public static getSchema<TSchema>(key: Symbol): TSchema {
        const schema = FormModel.schema.get(key) as TSchema;
        if (!schema) {
            throw new Error(`A schema for the specified form model constructor does not exist.`);
        }

        return schema;
    }

    /**
     * Registers a schema in the `FormModel` by associating it with a unique key.
     *
     * @param key - A unique `Symbol` used to identify the schema.
     * @param schema - The schema object to be registered, implementing the `ISchema` interface.
     */
    public static registerSchema(key: Symbol, schema: ISchema): void {
        FormModel.schema.set(key, schema);
    }
}