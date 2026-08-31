import { IEntity } from "./entity";

/** Describes a hierarchical entity definition with a unique identifier and an optional parent-child relationship. */
export interface IDefinition {
    /** The unique identifier of the definition. */
    readonly id: string;
    /** The name of the definition. */
    readonly name: string;
    /** The entity type that values conforming to this definition resolve to. */
    readonly valueType: IEntity<Definition>;
    /** The parent definition, if any. */
    readonly parent?: IDefinition;

    /** The child definitions declared beneath this definition. */
    readonly children: ReadonlyArray<IDefinition>;
}

/** Represents an abstract base class for hierarchical entity definitions with unique identifiers and optional parent-child relationships. */
export abstract class Definition implements IDefinition {
    public readonly id: string;
    public readonly name: string;
    public readonly valueType: IEntity<Definition>;
    public readonly parent?: IDefinition;

    private readonly _children: IDefinition[] = [];

    constructor(name: string, parent?: IDefinition) {
        this.id = crypto.randomUUID();
        this.name = name;
        this.parent = parent;
    }

    public get children(): ReadonlyArray<IDefinition> {
        return this._children;
    }

    public abstract createNew(parent: IEntity<Definition>): Object;

    protected registerChild(child: IDefinition): void {
        this._children.push(child);
    }
}
