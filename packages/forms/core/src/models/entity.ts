type EntityKeys<TAttributes> = {
    readonly [key in keyof TAttributes]: TAttributes[key] extends ChildEntityAttribute ? key : never;
}[keyof TAttributes];

export type ChildEntityAttribute = undefined | IEntity | IEntity[];

export type EntityMap<TAttributes> = Pick<TAttributes, EntityKeys<TAttributes>>;

export interface IEntityAttributes {
    readonly id: string;
    readonly revision?: number;
}

 export interface IEntity<TAttributes extends IEntityAttributes = IEntityAttributes> {
    readonly id: string;
    readonly revision: number;
};

export abstract class Entity<TAttributes extends IEntityAttributes = IEntityAttributes> implements IEntity {
    readonly id: string;
    readonly revision: number;

    public isDisabled?: boolean = false;

    constructor(id = "", revision: number = 1) {
        this.id = id;
        this.revision = revision;
    }

    protected getChildren(): EntityMap<TAttributes> {
        return <EntityMap<TAttributes>>{};
    }
}