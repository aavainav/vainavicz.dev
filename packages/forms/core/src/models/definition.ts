export type DefinitionConstructor<TDefinition extends IDefinition<any>> = { new() : TDefinition };

export interface IDefinition<TValueType> {
    readonly id: string;
    readonly name: string;
    readonly valueType: TValueType;
    readonly parent: IDefinition<TValueType>;
    
    readonly children: IDefinition<TValueType>[];
}

export abstract class Definition<TValueType> implements IDefinition<TValueType> {
    public readonly id: string;
    public readonly name: string;
    public readonly valueType: TValueType;
    public readonly parent: IDefinition<TValueType> ;

    public children: IDefinition<TValueType>[] = [];

    constructor(id: string, name: string, valueType: TValueType, parent: IDefinition<TValueType>) {
        this.id = id;
        this.name = name;
        this.valueType = valueType;
        this.parent = parent;
    }

    public getChildren(): IDefinition<TValueType>[] {
        return this.children;
    }

    public createNew(ctor: DefinitionConstructor<IDefinition<TValueType>>): IDefinition<TValueType> {
        return new ctor();
    }

    // TODO: Try to decouple this method from TValueType, so we don't have to cast to unknown.
    protected registerChild<T>(child: IDefinition<T>): void {
        this.children.push(child as unknown as IDefinition<TValueType>);
    }
}