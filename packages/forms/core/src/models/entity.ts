import { Definition } from "./definition";
import { Mutable } from "../utilities/mutable";

export type EntityConstructor<TChildDefinition extends Definition> = new (id?: string, revision?: number) => Entity<TChildDefinition>;

export interface IEntity<TChildDefinition extends Definition> {
    readonly id?: string;
    readonly revision?: number;

    readonly definition: Definition;

    getDefinition<TDefinition>(): TDefinition;
    getChildDefinitions(): TChildDefinition[];
    getDefinitionByName(name: string): Definition;
    set<TValue>(definition: TChildDefinition, value: TValue): void;
};

/**
 * Represents an abstract base class for an entity that is defined by a specific definition type.
 * This class provides functionality for managing entity definitions, values, and relationships.
 *
 * @template TChildDefinition - The type of the child definition associated with the entity.
 * 
 * @implements IEntity<TChildDefinition>
 * @abstract
 */
export abstract class Entity<TChildDefinition extends Definition> implements IEntity<TChildDefinition> {
    readonly id?: string;
    readonly revision?: number;
 
    readonly definition: Definition;

    private static definitionRegistry: Map<EntityConstructor<Definition>, Definition> = new Map<EntityConstructor<Definition>, Definition>();
    private readonly values: Map<TChildDefinition, any> = new Map<TChildDefinition, any>();

    /**
     * Constructs a new instance of the Entity class.
     *
     * @param id - An optional unique identifier for the entity. If not provided, a new UUID will be generated.
     * @param revision - An optional revision number for the entity. Defaults to 0 if not provided.
     */
    constructor(id?: string, revision?: number) {
        this.id = id ?? crypto.randomUUID();
        this.revision = revision ?? 0;

        const typeEntity = Entity.resolveDefinition<TChildDefinition>(this.constructor as EntityConstructor<TChildDefinition>);
        this.definition = <Definition>typeEntity;
        this.initializeDefinitionValues();
    }

    /**
     * Retrieves the definition associated with the current entity.
     * 
     * @typeParam TDefinition - The expected type of the definition.
     * @returns The definition cast to the specified type `TDefinition`.
     */
    public getDefinition<TDefinition>(): TDefinition {
        return <TDefinition>this.definition;
    }

    /**
     * Retrieves the definitions associated with the current entity.
     *
     * @returns {TChildDefinition[]} An array of child definitions cast to the `TChildDefinition` type.
     */
    public getChildDefinitions(): TChildDefinition[] {
        return this.definition.children as TChildDefinition[];
    }

    /**
     * Retrieves a definition by its name from the entity's definitions.
     *
     * @param name - The name of the definition to retrieve.
     * @returns The definition object that matches the provided name.
     * @throws {Error} If no definition with the specified name is found.
     */
    public getDefinitionByName(name: string): Definition {
        const definition = this.getChildDefinitions().find((def) => def.name === name);

        if (!definition) {
            throw new Error(`Definition with name ${name} not found in entity definitions.`);
        }

        return definition;
    }

    /**
     * Sets the value for a given definition element.
     *
     * @template TValue - The type of the value to be set.
     * @param definition - The definition element for which the value is being set.
     * @param value - The value to associate with the specified definition element.
     * @throws {Error} If the provided definition element is invalid.
     */
    public set<TValue>(definition: TChildDefinition, value: TValue): void {
        this.validateDefinition(definition);
        this.values.set(definition, value);
    }

    /**
     * Clears the definition registry for the `Entity` class.
     * This method removes all entries from the static `definitionRegistry`,
     * effectively resetting it to an empty state.
     */
    public static clearDefinitionRegistry(): void {
        Entity.definitionRegistry.clear();
    }

    /**
     * Creates a new instance of an entity using the provided constructor and assigns it the same definition as the parent entity.
     *
     * @template TDefinition - The type of the definition associated with the entity.
     * @template TEntity - The type of the entity being created.
     * 
     * @param ctor - The constructor function for the entity to be created.
     * @param parent - The parent entity from which the definition will be inherited.
     * 
     * @returns A new instance of the entity with the inherited definition.
     */
    public static create<TDefinition extends Definition, TEntity extends Entity<TDefinition>>(ctor: EntityConstructor<TDefinition>, parent: Entity<TDefinition>): TEntity {
        const entity = new ctor() as TEntity;
        (entity as Mutable<Entity<Definition>>).definition = parent.definition;
        
        return entity;
    }

    /**
     * Retrieves the value(s) associated with the given child definition(s).
     *
     * @template TValue - The type of the value(s) to be retrieved.
     * @param definition - A single child definition or an array of child definitions.
     *                      If an array is provided, the method returns an array of values
     *                      corresponding to each definition. If a single definition is provided,
     *                      the method returns the value associated with it.
     * @returns The value(s) associated with the provided definition(s). If an array of definitions
     *          is provided, an array of values is returned. If a single definition is provided, a
     *          single value is returned.
     */
    protected get<TValue>(definition: TChildDefinition): TValue;
    protected get<TValue>(definition: TChildDefinition): TValue[];
    protected get<TValue>(definition: TChildDefinition): TValue | TValue[] {
        if (Array.isArray(definition)) {
            return definition.map((def) => this.values.get(def)) as TValue[];
        } else {
            const value = this.values.get(definition) as TValue;

            if (!value) {
                throw new Error(`A field was not found for definition with name ${definition.name} for section ${definition.parent?.name}.`);
            }

            return value;
        }
    }

    /**
     * Registers a definition for a specific entity type in the definition registry.
     *
     * @template TDefinition - The type of the definition being registered.
     * @param type - The constructor of the entity type for which the definition is being registered.
     * @param definition - The definition to associate with the specified entity type.
     */
    protected static registerDefinition<TDefinition extends Definition>(type: EntityConstructor<TDefinition>, definition: Definition): void {
        Entity.definitionRegistry.set(type, definition);
    }

    /**
     * Resolves and retrieves the definition associated with a given entity constructor.
     * 
     * @template TDefinition - The type of the definition to be resolved.
     * @param ctor - The constructor of the entity whose definition is to be resolved.
     * @returns The definition associated with the provided entity constructor.
     * @throws {Error} If the definition for the specified entity type is not registered.
     */
    protected static resolveDefinition<TDefinition extends Definition>(ctor: EntityConstructor<TDefinition>): TDefinition {
        const definition = Entity.definitionRegistry.get(ctor);
        if (!definition) {
            throw new Error(`Definition for entity type ${ctor.name} is not registered.`);
        }

        return definition as TDefinition;
    }

    private initializeDefinitionValues(): void {
        this.getChildDefinitions().forEach((definition) => {
            this.set(definition, definition.createNew(this));
        });
    }
 
    private validateDefinition(definition: Definition): void {
        if (definition === null || definition === undefined) {
            throw new Error("Definition cannot be null or undefined.");
        }

        if (!this.definition.children.includes(definition)) {
            throw new Error(`Definition with id ${definition.id} is not a child of entity definition ${this.definition.id}.`);
        }
    }
}