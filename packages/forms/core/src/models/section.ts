import { EntityModel, IEntity } from "./entity";
import FieldModel, { FieldType, FieldTypeMap } from "./field";

export interface ISection extends IEntity {
    readonly fields: Array<FieldModel<FieldTypeMap[FieldType]>>;
}

export default abstract class SectionModel extends EntityModel implements ISection {
    readonly fields: Array<FieldModel<FieldTypeMap[FieldType]>>;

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