// Utility type to make all properties of a type mutable (non-readonly)
export type Mutable<T> = { -readonly[P in keyof T]: T[P] };