export function ifNullOrUndefined(value: any, name: string, message: string | undefined = undefined): never | void {
    if (value === null || value === undefined) {
        throw new Error(`Error in ${name}: ${message ?? `Parameter "${name}" is null or undefined.`}`);
    }
}

export function ifUndefined(value: any, name: string, message: string | undefined = undefined): never | void {
    if (value === undefined) {
        throw new Error(`Error in ${name}: ${message ?? `Parameter "${name}" is undefined.`}`);
    }
}

export function ifObjectEmpty(obj: object, name: string, message: string | undefined = undefined): never | void {
    if (Object.keys(obj).length === 0 && obj.constructor === Object) {
        throw new Error(`Error in ${name}: ${message ?? `Parameter "${name}" is an empty object.`}`);
    }
}