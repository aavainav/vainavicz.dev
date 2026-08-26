import { FieldDefinition, SectionModel } from "@forms/core";

interface IDropzoneLike {
    getFields(): Record<string, unknown>;
}

export function applyDropzoneFields<TSection extends SectionModel>(
    section: TSection,
    dropzone: IDropzoneLike,
    fieldMap: Record<string, FieldDefinition<any> | undefined>
): TSection {
    let updated = section;
    const fields = dropzone.getFields();

    for (const key of Object.keys(fieldMap)) {
        const definition = fieldMap[key];
        const field = fields[key];

        if (definition && field !== undefined) {
            updated = updated.set(definition, field);
        }
    }

    return updated;
}
