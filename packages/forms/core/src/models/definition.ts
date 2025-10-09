export type TValueType = string | number | boolean | any;

export interface IDefinition {
    readonly id: string;
    readonly name: string;
    readonly valueType: TValueType;
    
    readonly children: IDefinition[];
}

export abstract class Definition implements IDefinition {
    public readonly id: string;
    public readonly name: string;
    public readonly valueType: TValueType;
    public children: IDefinition[] = [];

    constructor(id: string, name: string, valueType: TValueType) {
        this.id = id;
        this.name = name;
        this.valueType = valueType;
    }

    addChild(child: IDefinition): void {
        this.children.push(child);
    }
}