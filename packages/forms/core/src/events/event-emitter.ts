export interface IEventEmitter<TEvents extends Record<string, any>> {
    on<K extends keyof TEvents>(eventName: K, listener: (payload: TEvents[K]) => void): void;
    off<K extends keyof TEvents>(eventName: K, listener: (payload: TEvents[K]) => void): void;
    emit<K extends keyof TEvents>(eventName: K, payload: TEvents[K]): void;
}

/**
 * A generic event emitter class that allows registering, deregistering, and emitting events
 * with strongly-typed payloads. The `EventEmitter` is parameterized by a type `TEvents`,
 * which defines the shape of the events and their corresponding payloads.
 *
 * @template TEvents - A record type where the keys represent event names (as strings),
 *                     and the values are arrays of functions representing the event listeners.
 */
export class EventEmitter<TEvents extends Record<string, any>> {
    private listeners: { [K in keyof TEvents]?: ((payload: TEvents[K]) => void)[] } = {};

    /**
     * Registers an event listener for a specific event.
     *
     * @template K - The type of the event name, constrained to the keys of `TEvents`.
     * @param eventName - The name of the event to listen for.
     * @param listener - A callback function that will be invoked when the event is emitted.
     *                   The callback receives the event payload as its argument.
     */
    public on<K extends keyof TEvents>(eventName: K, listener: (payload: TEvents[K]) => void): void {
        if (!this.listeners[eventName]) {
            this.listeners[eventName] = [];
        }

        this.listeners[eventName]?.push(listener);
    }

    /**
     * Removes a specific listener for the given event.
     *
     * @template K - The type of the event name, constrained to the keys of `TEvents`.
     * @param eventName - The name of the event for which the listener should be removed.
     * @param listener - The callback function to be removed from the event's listener list.
     */
    public off<K extends keyof TEvents>(eventName: K, listener: (payload: TEvents[K]) => void): void {
        if (this.listeners[eventName]) {
            this.listeners[eventName] = this.listeners[eventName]?.filter(l => l !== listener);
        }
    }

    /**
     * Emits an event to all registered listeners for the specified event name.
     *
     * @template K - The type of the event name, which must be a key of `TEvents`.
     * @param eventName - The name of the event to emit.
     * @param payload - The payload to pass to the event listeners, corresponding to the type of the event.
     */
    public emit<K extends keyof TEvents>(eventName: K, payload: TEvents[K]): void {
        if (this.listeners[eventName]) {
            this.listeners[eventName]?.forEach(listener => listener(payload));
        }
    }
}