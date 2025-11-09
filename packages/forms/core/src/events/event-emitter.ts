export interface IEventEmitter  {
}

/**
 * An abstract class that provides a basic implementation of an event emitter.
 * It allows registering, unregistering, and emitting events with associated callbacks.
 * 
 * @implements {IEventEmitter}
 */
export abstract class EventEmitter implements IEventEmitter {
    private readonly events: Record<string, Function[]> = {};

    /**
     * Registers an event listener for a specific event.
     *
     * @param event - The name of the event to listen for.
     * @param callback - The function to be executed when the event is emitted.
     *                   This function will be added to the list of listeners for the specified event.
     */
    public on(event: string, callback: Function): void {
        if (!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(callback);
    }

    /**
     * Removes a specific callback function from the list of listeners for a given event.
     *
     * @param event - The name of the event to remove the callback from.
     * @param callback - The callback function to be removed.
     */
    public off(event: string, callback: Function): void {
        if (!this.events[event]) return;
        this.events[event] = this.events[event].filter(cb => cb !== callback);
    }

    /**
     * Emits an event with the specified name and passes the provided data to all registered callbacks.
     *
     * @param event - The name of the event to emit.
     * @param data - The data to pass to the event's callbacks.
     */
    public emit(event: string, data: any): void {
        if (!this.events[event]) return;
        this.events[event].forEach(callback => callback(data));
    }
} 