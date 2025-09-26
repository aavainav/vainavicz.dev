export interface IEntity {
    readonly id?: string;
    readonly title: string | undefined;
    isDisabled?: boolean;
}

export abstract class EntityModel implements IEntity {
    readonly id: string;
    readonly title: string | undefined;

    public isDisabled?: boolean = false;

    constructor(entity: IEntity) {
        this.id = entity.id ?? crypto.randomUUID();
        this.title = entity.title;
    }
}