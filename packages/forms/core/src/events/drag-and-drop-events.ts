import { EventEmitter } from "./event-emitter";

/**
 * A class that extends `EventEmitter` to provide a set of methods for handling
 * drag-and-drop events. This class allows emitting and listening to custom
 * drag-and-drop events such as `drag-start`, `drag-end`, and `drop`.
 *
 * @extends EventEmitter
 */
export class DragAndDropEvents extends EventEmitter {
    /**
     * Emits a "drag-start" event with the provided data.
     *
     * @param data - The data to be emitted with the "drag-start" event.
     */
    public emitDragStart(data: any) {
        this.emit("drag-start", data);
    }

    /**
     * Emits a "drag-end" event with the provided data.
     *
     * @param data - The data associated with the drag-end event.
     */
    public emitDragEnd(data: any) {
        this.emit("drag-end", data);
    }

    /**
     * Emits a "drop" event with the provided data.
     *
     * @param data - The data associated with the drop event.
     */
    public emitDrop(data: any) {
        this.emit("drop", data);
    }

    /**
     * Registers a listener for the "drag-start" event.
     *
     * @param listener - A callback function that will be invoked when the "drag-start" event is triggered.
     * The callback receives the event data as its argument.
     */
    public onDragStart(listener: (data: any) => void) {
        this.on("drag-start", listener);
    }

    /**
     * Registers a listener for the "drag-end" event.
     *
     * @param listener - A callback function that will be invoked when the "drag-end" event is triggered.
     * The callback receives an object containing event-specific data.
     */
    public onDragEnd(listener: (data: any) => void) {
        this.on("drag-end", listener);
    }

    /**
     * Registers a listener for the "drop" event.
     *
     * @param listener - A callback function that will be invoked when the "drop" event occurs.
     * The function receives the event data as its argument.
     */
    public onDrop(listener: (data: any) => void) {
        this.on("drop", listener);
    }
}