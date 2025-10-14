import { Definition } from "./definition";
import { TValueType } from "./field";

type EntityKeys<TAttributes> = {
    readonly [key in keyof TAttributes]: TAttributes[key] extends ChildEntityAttribute ? key : never;
}[keyof TAttributes];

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
        TDefinition = Definition<TValueType>
    > implements IEntity<TAttributes, TDefinition> {
    readonly id: string;
    readonly revision: number;

    readonly definition: TDefinition;

    constructor(id = "", revision: number = 1) {
        this.id = id;
        this.revision = revision;

        this.definition = {} as TDefinition;
    }

    public getDefinition(): TDefinition {
        return this.definition;
    }

    protected get<TValue>(element: TValue): TValue | undefined {
        return this.definition ? element : undefined;
    }

    protected getAttributes(): EntityMap<TAttributes> {
        return <EntityMap<TAttributes>>{};
    }

    protected registerDefinition<TDefinition>(type: TDefinition, definition: TDefinition): void {
        
    }
}