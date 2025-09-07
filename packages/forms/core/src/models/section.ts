import { IEntity } from "./entity";
import { FieldModel, FieldType } from "./field";

export interface ISection extends IEntity {
    readonly id: string;
    readonly parentId: string | null;
    readonly fields: Record<string, FieldModel<FieldType>>;
}

export abstract class SectionModel implements ISection {
    readonly id: string;
    readonly parentId: string | null = null;
    readonly fields: Record<string, FieldModel<FieldType>>;

    constructor(section: ISection) {
        this.id = section.id;
        this.parentId = section.parentId;
        this.fields = section.fields;
    }

    static initialize(parentId: string | null): ISection {
        return {
            id: crypto.randomUUID(),
            parentId: parentId,
            fields: {}
        };
    }
}