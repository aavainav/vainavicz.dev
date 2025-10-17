import { IEntity } from "./entity";

export type DefinitionConstructor<TDefinition extends IDefinition> = { new(name: string) : TDefinition };

export interface IDefinition<TEntity extends IEntity = IEntity> {
    readonly id: string;
    readonly name: string;
    readonly valueType: TEntity;
    readonly parent?: IDefinition;

    readonly children: IDefinition[];
}

export abstract class Definition<TEntity extends IEntity> implements IDefinition {
    public readonly id: string;
    public readonly name: string;
    public readonly valueType: TEntity;
    public readonly parent?: IDefinition;

    public children: IDefinition[] = [];

    constructor(id: string, name: string, parent?: IDefinition) {
        this.id = id;
        this.name = name;
        this.parent = parent;
    }

    public getChildren(): IDefinition[] {
        return this.children;
    }

    public createNew(name: string, ctor: DefinitionConstructor<IDefinition>): IDefinition {
        return new ctor(name);
    }

    protected registerChild(child: IDefinition): void {
        this.children.push(child);
    }
}