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

    protected abstract createNew(): TValueType;

    protected registerChild(child: IDefinition<TValueType>): void {
        this.children.push(child);
    }
}