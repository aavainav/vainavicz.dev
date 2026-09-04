/**
 * Represents a value/description pair.
 *
 * This is structurally identical to `IOptionValue` in `@forms/core`, and so is assignable to it in both
 * directions without a cast. It is declared here rather than imported so this package carries no runtime
 * dependencies: the data it holds is plain strings, and the script that generates it runs under bare node.
 */
export interface IValueListOption {
    readonly value: string;
    readonly description: string;
}
