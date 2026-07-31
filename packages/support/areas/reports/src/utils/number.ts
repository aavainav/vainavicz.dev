export function isNumeric(value: unknown): boolean {
    if (typeof value !== "string") {
        return false;
    }
    
    return /^-?\d+(\.\d+)?$/.test(value);
}