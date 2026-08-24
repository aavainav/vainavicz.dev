import { useEffect, useMemo, useRef } from "react";
import { IEvent, IEventEmitterOptions, EventCallback, EventEmitter } from "@common/event-emitter";

/**
 * Subscribes to an `IEvent` for the lifetime of the component and cleans up automatically.
 * The callback is always the latest one passed in, so it doesn't need to be memoized by the caller.
 *
 * @param event The event to subscribe to. Pass `undefined` to skip subscribing (e.g. while loading).
 * @param callback Invoked with the event's args whenever it fires.
 * @param deps Optional dependency list controlling when the subscription is re-created.
 *             Defaults to `[event]`.
 */
export function useEvent<TArgs>(event: IEvent<TArgs> | undefined, callback: EventCallback<TArgs>, deps: React.DependencyList = [event]): void {
    const callbackRef = useRef(callback);
    callbackRef.current = callback;

    useEffect(() => {
        if (!event) {
            return;
        }

        const listener = event(args => callbackRef.current(args));
        return () => listener.remove();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);
}

/**
 * Creates an `EventEmitter` that is stable across re-renders (like `useRef`, but exposes
 * the emitter's `.event` for subscribing and `.emit` for firing).
 */
export function useEventEmitter<TArgs = void>(name?: string, options?: IEventEmitterOptions): EventEmitter<TArgs> {
    return useMemo(() => new EventEmitter<TArgs>(name, options), []);
}