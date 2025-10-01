export enum DropzoneType {
    Person,
    Vehicle
}

export interface IDropzone {
    readonly id: string;
    readonly type: DropzoneType;
}