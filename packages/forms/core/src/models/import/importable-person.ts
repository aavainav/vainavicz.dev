export interface IImportablePerson {
    readonly id: string;
    readonly firstName: string;
    readonly middleName?: string;
    readonly lastName: string;
    readonly age: number;
}