/**
 * Represents a code/description pair, e.g. the value of a code-driven select field (`value` is the code, `description` is the spelled-out text).
 * Intentionally duplicated in `models/field.ts` rather than shared, so the model and component layers don't depend on each other.
 */
export interface IOptionValue {
    readonly value: string;
    readonly description: string;
}
