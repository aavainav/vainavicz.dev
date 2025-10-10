type Exact<T, U> = T extends U
    ? Exclude<keyof T, keyof U> extends never
        ? T
        : never
    : never;

export function assertExact<T, U>(value: Exact<T, U>): void {
    // This function does nothing at runtime, but it ensures at compile time
    // that 'value' is exactly of type T and not a subtype or supertype of U.
}