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

    constructor(id = crypto.randomUUID(), revision: number = 1) {
        this.id = id;
        this.revision = revision;
    }
}