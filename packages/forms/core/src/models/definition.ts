import { IEntity } from "./entity";

export interface IDefinition {
    readonly id: string;
    readonly name: string;
    readonly valueType: IEntity<Definition>;
    readonly parent?: IDefinition;

    readonly children: IDefinition[];
}

export abstract class Definition implements IDefinition {
    public readonly id: string;
    public readonly name: string;
    public readonly valueType: IEntity<Definition>;
    public readonly parent?: IDefinition;

    public children: IDefinition[] = [];

    constructor(name: string, parent?: IDefinition) {
        this.id = crypto.randomUUID();
        this.name = name;
        this.parent = parent;
    }

    public getChildren(): IDefinition[] {
        return this.children;
    }

    public abstract createNew(parent: IEntity<Definition>): Object;

    protected registerChild(child: IDefinition): void {
        this.children.push(child);
    }
}