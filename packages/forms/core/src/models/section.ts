import { EntityModel, IEntity } from "./entity";
import FieldModel, { FieldType, FieldTypeMap } from "./field";

export interface ISection extends IEntity {
    readonly fields: Map<string, FieldModel<FieldTypeMap[FieldType]>>;
}

export default abstract class SectionModel extends EntityModel implements ISection {
    readonly fields: Map<string, FieldModel<FieldTypeMap[FieldType]>>;

    constructor(section: ISection) {
        super(section);

        this.fields = section.fields;
    }

    abstract get path(): string;

    static initialize<T extends SectionModel>(
        this: new (section: ISection) => SectionModel,
        name: string,
        title: string
    ): SectionModel {
        return new this({
            id: crypto.randomUUID(),
            name,
            title,
            fields: new Map<string, FieldModel<FieldTypeMap[FieldType]>>()
        });
    }
}  