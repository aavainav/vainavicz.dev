import { IEntity } from "./entity";

export interface IDefinition {
    readonly id: string;
    readonly name: string;
    readonly valueType: IEntity<Definition>;
    readonly parent?: IDefinition;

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
