export type DefinitionConstructor<TDefinition extends IDefinition<any>> = { new(name: string) : TDefinition };

export interface IDefinition<TValueType> {
    readonly id: string;
    readonly name: string;
    readonly parent?: IDefinition<TValueType>;
    
    readonly children: IDefinition<TValueType>[];
}

export abstract class Definition<TValueType> implements IDefinition<TValueType> {
    public readonly id: string;
    public readonly name: string;
    public readonly parent?: IDefinition<TValueType>;

    public children: IDefinition<TValueType>[] = [];

    constructor(id: string, name: string, parent?: IDefinition<TValueType>) {
        this.id = id;
        this.name = name;
        this.parent = parent;
    }

    public getChildren(): IDefinition<TValueType>[] {
        return this.children;
    }

    public createNew(ctor: DefinitionConstructor<IDefinition<TValueType>>): IDefinition<TValueType> {
        return new ctor("");
    }

    protected registerChild<T extends TValueType>(child: IDefinition<T>): void {
        this.children.push(child as IDefinition<TValueType>);
    }
}