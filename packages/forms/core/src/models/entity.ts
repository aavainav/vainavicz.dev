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

    constructor(id?: string, revision?: number) {
        this.id = id ?? crypto.randomUUID();
        this.revision = revision ?? 0;

        const typeEntity = Entity.resolveDefinition<TDefinition>(this.constructor as EntityConstructor<TDefinition>);
        this.definition = <TDefinition>typeEntity;
        this.initializeDefinitionValues();
    }

    public getDefinitions(): TDefinition[] {
        return this.definition.children as TDefinition[];
    }

    public getDefinitionByName(name: string): TDefinition {
        const definition = this.getDefinitions().find((def) => def.name === name);

        if (!definition) {
            throw new Error(`Definition with name ${name} not found in entity definitions.`);
        }

        return definition;
    }

    public set<TValue>(element: TDefinition, value: TValue): void {
        this.validateDefinition(element);
        this.values.set(element, value);
    }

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