import { Definition, DefinitionConstructor, IDefinition } from "./definition";
import { TValueType } from "./field";

type EntityKeys<TAttributes> = {
    readonly [key in keyof TAttributes]: TAttributes[key] extends ChildEntityAttribute ? key : never;
}[keyof TAttributes];

export type EntityConstructor<T extends IEntity> = new (...args: any[]) => T;
export type ChildEntityAttribute = undefined | IEntity | IEntity[];
export type EntityMap<TAttributes> = Pick<TAttributes, EntityKeys<TAttributes>>;

export interface IEntityAttributes {
    readonly id: string;
    readonly revision?: number;
}

 export interface IEntity<TAttributes extends IEntityAttributes = IEntityAttributes, TDefinition = Definition<TValueType>> {
    readonly id: string;
    readonly revision: number;

    readonly definition: TDefinition;
};

export abstract class Entity<
        TAttributes extends IEntityAttributes = IEntityAttributes, 
        TDefinition extends Definition<TValueType> = Definition<TValueType>
    > implements IEntity<TAttributes, TDefinition> {
    readonly id: string;
    readonly revision: number;

    readonly definition: TDefinition;

    private static definitionRegistry: Map<EntityConstructor<any>, Definition<TValueType>> = new Map<EntityConstructor<any>, Definition<TValueType>>();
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

    protected getAttributes(): EntityMap<TAttributes> {
        return <EntityMap<TAttributes>>{};
    }

    protected static registerDefinition<
        TDefinition extends Definition<TValueType>,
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
            this.set(definition, definition.createNew(definition.constructor as DefinitionConstructor<IDefinition<TValueType>>));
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