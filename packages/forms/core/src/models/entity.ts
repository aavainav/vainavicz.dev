export interface IEntity {
    readonly id: string;
    readonly parentId: string | null;
}

export abstract class EntityModel implements IEntity {
    readonly id: string;
    readonly parentId: string | null;

    constructor(entity: IEntity) {
        this.id = entity.id;
        this.parentId = entity.parentId;
    }

    abstract getParent(): IEntity | null; 
}