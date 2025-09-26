import { EntityModel, IEntity } from "./entity";
import FieldModel, { FieldType, FieldTypeMap } from "./field";

export interface ISection extends IEntity {
    readonly fields: Record<string, FieldModel<FieldTypeMap[FieldType]>>;
}

export default abstract class SectionModel extends EntityModel implements ISection {
    readonly fields: Record<string, FieldModel<FieldTypeMap[FieldType]>>;

    constructor(section: ISection) {
        super(section);

        this.fields = section.fields;
    }

    abstract get path(): string;

    static initialize<T extends SectionModel>(
        ctor: new (section: ISection) => T,
        section: ISection
    ): T {
        return new ctor(section);
    }
} 