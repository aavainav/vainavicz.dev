import { Definition, DefinitionConstructor, IDefinition } from "./definition";

export type EntityConstructor<TEntity extends IEntity> = new (...args: any[]) => TEntity;

 export interface IEntity<TDefinition = Definition<any>> {
    readonly id: string;
    readonly revision: number;

    readonly definition: TDefinition;
};

export abstract class Entity<TDefinition extends Definition<any> = Definition<any>> implements IEntity<TDefinition> {
    readonly id: string;
    readonly revision: number;
 
    readonly definition: TDefinition;

    private static definitionRegistry: Map<EntityConstructor<any>, Definition<any>> = new Map<EntityConstructor<any>, Definition<any>>();
    private readonly values: Map<TDefinition, any> = new Map<TDefinition, any>();

    constructor(id = "", revision: number = 1) {
        this.id = id;
        this.revision = revision;

        const typeEntity = Entity.resolveDefinition<TDefinition>(this.constructor as EntityConstructor<any>);
        this.definition = <TDefinition>typeEntity;
        this.initializeDefinitionValues();
    }

    public getDefinitions(): TDefinition[] {
        return this.definition.children as TDefinition[];
    }

    protected get<TValue>(element: TDefinition): TValue {
        this.validateDefinition(element);
        return this.values.get(element);
    }

    protected set<TValue>(element: TDefinition, value: TValue): void {
        this.validateDefinition(element);
        this.values.set(element, value);
    }

    protected static registerDefinition<
        TDefinition extends Definition<any>,
        T extends IEntity
    >(type: EntityConstructor<T>, definition: TDefinition): void {
        Entity.definitionRegistry.set(type, definition);
    }

    protected static resolveDefinition<TDefinition extends Definition<any>>(ctor: EntityConstructor<any>): TDefinition {
        const definition = Entity.definitionRegistry.get(ctor);
        if (!definition) {
            throw new Error(`Definition for entity type ${ctor.name} is not registered.`);
        }

        return definition as TDefinition;
    }

    private initializeDefinitionValues(): void {
        this.getDefinitions().forEach((definition) => {
            this.set(definition, definition.createNew(definition.name, definition.constructor as DefinitionConstructor<IDefinition<any>>));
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