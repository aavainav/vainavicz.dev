export interface IDropzone {
    readonly id: string;
    
    onDragOver(event: DragEvent): void;
    onDrop(event: DragEvent): void;
}