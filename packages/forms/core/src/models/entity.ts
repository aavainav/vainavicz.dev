import { Definition } from "./definition";
import { Mutable } from "../utilities/mutable";

export type EntityConstructor<TDefinition extends Definition> = new (id?: string, revision?: number) => Entity<TDefinition>;

export interface IEntity<TDefinition extends Definition> {
    readonly id?: string;
    readonly revision?: number;

    readonly definition: TDefinition;
};

/**
 * Represents an abstract base class for an entity that is defined by a specific definition type.
 * This class provides functionality for managing entity definitions, values, and relationships.
 *
 * @template TDefinition - The type of the definition associated with the entity.
 * 
 * @implements IEntity<TDefinition>
 */
export abstract class Entity<TDefinition extends Definition> implements IEntity<TDefinition> {
    readonly id?: string;
    readonly revision?: number;
 
    readonly definition: TDefinition;

    private static definitionRegistry: Map<EntityConstructor<Definition>, Definition> = new Map<EntityConstructor<Definition>, Definition>();
    private readonly values: Map<TDefinition, any> = new Map<TDefinition, any>();

    /**
     * Constructs a new instance of the Entity class.
     *
     * @param id - An optional unique identifier for the entity. If not provided, a new UUID will be generated.
     * @param revision - An optional revision number for the entity. Defaults to 0 if not provided.
     */
    constructor(id?: string, revision?: number) {
        this.id = id ?? crypto.randomUUID();
        this.revision = revision ?? 0;

        const typeEntity = Entity.resolveDefinition<TDefinition>(this.constructor as EntityConstructor<TDefinition>);
        this.definition = <TDefinition>typeEntity;
        this.initializeDefinitionValues();
    }


    /**
     * Retrieves the definitions associated with the current entity.
     *
     * @returns {TDefinition[]} An array of child definitions cast to the `TDefinition` type.
     */
    public getDefinitions(): TDefinition[] {
        return this.definition.children as TDefinition[];
    }

    /**
     * Retrieves a definition by its name from the entity's definitions.
     *
     * @param name - The name of the definition to retrieve.
     * @returns The definition object that matches the provided name.
     * @throws {Error} If no definition with the specified name is found.
     */
    public getDefinitionByName(name: string): TDefinition {
        const definition = this.getDefinitions().find((def) => def.name === name);

        if (!definition) {
            throw new Error(`Definition with name ${name} not found in entity definitions.`);
        }

        return definition;
    }

    /**
     * Sets the value for a given definition element.
     *
     * @template TValue - The type of the value to be set.
     * @param element - The definition element for which the value is being set.
     * @param value - The value to associate with the specified definition element.
     * @throws {Error} If the provided definition element is invalid.
     */
    public set<TValue>(element: TDefinition, value: TValue): void {
        this.validateDefinition(element);
        this.values.set(element, value);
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

    protected get<TValue>(definition: TDefinition): TValue;
    protected get<TValue>(definition: TDefinition): TValue[];
    protected get<TValue>(definition: TDefinition): TValue | TValue[] {
        if (Array.isArray(definition)) {
            return definition.map((def) => this.values.get(def)) as TValue[];
        } else {
            return this.values.get(definition) as TValue;
        }
    }

    protected static registerDefinition<TDefinition extends Definition>(type: EntityConstructor<TDefinition>, definition: Definition): void {
        Entity.definitionRegistry.set(type, definition);
    }

    protected static resolveDefinition<TDefinition extends Definition>(ctor: EntityConstructor<TDefinition>): TDefinition {
        const definition = Entity.definitionRegistry.get(ctor);
        if (!definition) {
            throw new Error(`Definition for entity type ${ctor.name} is not registered.`);
        }

        return definition as TDefinition;
    }

    private initializeDefinitionValues(): void {
        this.getDefinitions().forEach((definition) => {
            this.set(definition, definition.createNew(this));
        });
    }
 
    private validateDefinition(definition: TDefinition): void {
        if (definition === null || definition === undefined) {
            throw new Error("Definition cannot be null or undefined.");
        }

        if (!this.definition.children.includes(definition)) {
            throw new Error(`Definition with id ${definition.id} is not a child of entity definition ${this.definition.id}.`);
        }
    }
}