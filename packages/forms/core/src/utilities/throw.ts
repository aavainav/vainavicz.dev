export function ifNullOrUndefined(value: any, name: string, message: string | undefined = undefined): never | void {
    if (value === null || value === undefined) {
        throw new Error(`Error in ${name}: ${message ?? `Parameter "${name}" is null or undefined.`}`);
    }
}