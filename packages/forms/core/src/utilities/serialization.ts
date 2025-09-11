import FormModel from "../models/form";
import { ifNullOrUndefined } from "./throw";

/*
    * Serializes a FormModel into a JSON string.
    * Converts Map properties to plain objects for proper JSON serialization.
    * 
    * @param form - The FormModel instance to serialize.
    * @return A JSON string representation of the FormModel.
    * @throws Error if the form is null or undefined.
*/
export function serialize(form: FormModel): string {
    ifNullOrUndefined(form, "form");

    const pagesWithSectionsAndFields = Object.fromEntries(
        Array.from(form.pages.entries()).map(([pageKey, page]) => [
            pageKey,
            {
                ...page,
                sections: Object.fromEntries(
                    Array.from(page.sections.entries()).map(([sectionKey, section]) => [
                    sectionKey,
                    {
                        ...section,
                        fields: mapToObject(section.fields)
                    }
                    ]))
            }
        ])
    );

    const safeData = replaceUndefinedWithNull({ ...form, pages: pagesWithSectionsAndFields });
    return JSON.stringify(safeData);
}

export function objectToMap<K extends string, V>(obj: Record<K, V>): Map<K, V> {
    ifNullOrUndefined(obj, "obj");

    return new Map(Object.entries(obj) as [K, V][]);
}

export function mapToObject<K extends string, V>(map: Map<K, V>): Record<K, V> {
    ifNullOrUndefined(map, "map");

    return Object.fromEntries(map) as Record<K, V>;
}  

/*
    * Replaces all undefined values in an object with null.
    * This is useful for JSON serialization, as JSON does not support undefined values.
*/
function replaceUndefinedWithNull(obj: any): any {
    if (Array.isArray(obj)) {
        return obj.map(replaceUndefinedWithNull);
    } else if (obj && typeof obj === "object") {
        return Object.fromEntries(
            Object.entries(obj).map(([key, value]) => [key, value === undefined ? null : replaceUndefinedWithNull(value)])
        );
    }
    return obj;
}