import { Definition } from "./definition";
import { FormModel, FormModelConstructor } from "./form";

export type EntityConstructor<TDefinition extends Definition = Definition> = new (id?: string, revision?: number) => Entity<TDefinition>;

 export interface IEntity<TDefinition = Definition> {
    readonly id?: string;
    readonly revision?: number;

    readonly definition: TDefinition;
};

export abstract class Entity<TDefinition extends Definition = Definition> implements IEntity<TDefinition> {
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

    protected get<TValue>(element: TDefinition): TValue {
        this.validateDefinition(element);
        return this.values.get(element);
    }

    protected set<TValue>(element: TDefinition, value: TValue): void {
        this.validateDefinition(element);
        this.values.set(element, value);
    }

    protected static registerDefinition<TForm extends FormModel = FormModel, TDefinition extends Definition = Definition>(type: FormModelConstructor<TForm>, definition: TDefinition): void {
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