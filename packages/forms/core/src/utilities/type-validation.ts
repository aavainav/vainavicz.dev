import { IEntity } from "../models/entity";
import FieldModel, { FieldType } from "../models/field";
import { ifNullOrUndefined } from "./throw";

export function validateFieldType<T extends FieldType>(fieldModel: FieldModel<T> | undefined, expectedType: FieldType) {
    ifNullOrUndefined(fieldModel, fieldModel?.label ?? fieldModel?.id ?? "unknown field");

    if (fieldModel?.type !== expectedType) {
        throw new Error(`Invalid field type: expected ${expectedType} but got ${fieldModel?.type} for ${fieldModel?.label}`);
    }
}

export function validateType<T extends IEntity>(entity: IEntity, name: string, expectedType: T) {
    ifNullOrUndefined(entity, name);

    if (typeof entity !== typeof expectedType) {
        throw new Error(`Invalid entity type: expected ${typeof expectedType} but got ${typeof entity}`);
    }
}