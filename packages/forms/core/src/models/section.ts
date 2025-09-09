import { EntityModel, IEntity } from "./entity";
import FieldModel, { FieldType } from "./field";

export interface ISection extends IEntity {
    readonly title: string;
    readonly fields: Record<string, FieldModel<FieldType>>;
}

export default class SectionModel extends EntityModel implements ISection {
    readonly title: string;
    readonly fields: Record<string, FieldModel<FieldType>>;

    constructor(section: ISection) {
        super(section);

        this.title = section.title;
        this.fields = section.fields;
    }

    getParent(): IEntity | null {
        throw new Error("Method not implemented.");
    }

    static initialize(title: string, parentId: string | null): SectionModel {
        return new SectionModel({
            id: crypto.randomUUID(),
            title: title,
            parentId: parentId,
            fields: {}
        });
    }
}