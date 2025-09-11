export interface IEntity {
    readonly id: string;
    readonly name: string;
    readonly title: string | null;
}

export abstract class EntityModel implements IEntity {
    readonly id: string;
    readonly name: string;
    readonly title: string | null;

    constructor(entity: IEntity) {
        this.id = entity.id;
        this.name = entity.name;
        this.title = entity.title;
    }
}