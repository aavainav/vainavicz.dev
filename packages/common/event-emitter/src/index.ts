/** A callback invoked with an event's arguments each time the event fires. */
export type EventCallback<TArgs> = (args: TArgs) => Promise<void> | void | any;

/** Defines a function that subscribes a callback to an event and returns a listener that can be removed. */
export interface IEventSubscription<TArgs> {
    /** Subscribes the callback given. */
    (callback: EventCallback<TArgs>): IEventListener;
}

/** Defines an event that can be subscribed to, by calling it or through its members. */
export interface IEvent<TArgs = void> extends IEventSubscription<TArgs>, IEventProperties<TArgs> {
}

/** Defines the hooks an event emitter calls as its listeners come and go. */
export interface IEventEmitterOptions {
    /** Called when a listener is added and there were none before it. */
    onFirstListenerAdd?: () => void;
    /** Called when the only listener left is removed. */
    onLastListenerRemove?: () => void;
}

/** Defines a subscription to an event. */
export interface IEventListener {
    /** Ends the subscription. */
    remove: () => void;
}

/** Defines an event's name, and the ways to subscribe to it or derive another event from it. */
interface IEventProperties<TArgs> {
    /** The event's name. */
    readonly name: string;

    /** Returns an event that fires whenever this event or the one given fires. */
    aggregate: (event: IEvent<TArgs>) => IEvent<TArgs>;
    /** Returns an event that fires once this one has been quiet for the delay, with the last arguments or the reduced ones. */
    debounce: (delay: number, reduce?: (accumulated: TArgs, current: TArgs) => TArgs) => IEvent<TArgs>;
    /** Returns an event that only fires when the predicate passes. */
    filter: (predicate: (args: TArgs) => boolean) => IEvent<TArgs>;
    /** Emits this event's arguments through the emitter given each time it fires. */
    forward: (emitter: EventEmitter<TArgs>) => IEventListener;
    /** Returns an event that fires with the mapped arguments. */
    map: <T>(map: (args: TArgs) => T) => IEvent<T>;
    /** Subscribes a callback, the same as calling the event. */
    on: IEventSubscription<TArgs>;
    /** Subscribes a callback that is invoked at most once. */
    once: IEventSubscription<TArgs>;
    /** Returns an event that fires once for each item the splitter produces. */
    split: <T>(splitter: (args: TArgs) => Iterable<T>) => IEvent<T>;
}

/** Defines a value that can be read at any time, and followed as it changes. */
export interface IObservableValue<T> {
    /** Raised with the new value each time it changes. */
    readonly onChanged: IEvent<T>;
    /** The value held now. */
    readonly value: T;
}

const eventPrototype: IEventProperties<any> = {
    name: "",

    aggregate(event: IEvent<any>): IEvent<any> {
        return createEvent<any>(`${this.name}+${event.name}`, callback => {
            const firstListener = this.on(callback);
            const secondListener = event.on(callback);

            return {
                remove(): void {
                    firstListener.remove();
                    secondListener.remove();
                }
            };
        });
    },

    debounce(delay: number, reduce?: (accumulated: any, current: any) => any): IEvent<any> {
        let listener: IEventListener | undefined;
        let result: any;
        let handle: any;

        const emitter = new EventEmitter<any>(this.name, {
            onFirstListenerAdd: () => {
                listener = this.on(args => {
                    if (reduce && result !== undefined && args !== undefined) {
                        result = reduce(result, args);
                    } else if (args !== undefined) {
                        result = args;
                    }

                    clearTimeout(handle);
                    handle = setTimeout(() => {
                        const debounced = result;
                        result = undefined;
                        handle = undefined;

                        void emitter.emit(debounced!);
                    }, delay);
                });
            },
            onLastListenerRemove: () => {
                listener?.remove();
                listener = undefined;
            }
        });

        return emitter.event;
    },

    filter(predicate: (args: any) => boolean): IEvent<any> {
        return createEvent<any>(this.name, callback => {
            return this.on(async (args: any) => {
                if (predicate(args)) {
                    await invokeCallback(callback, args);
                }
            });
        });
    },

    forward(emitter: EventEmitter<any>): IEventListener {
        return this.on(args => emitter.emit(args));
    },

    map<T>(map: (args: any) => T): IEvent<T> {
        return createEvent<T>(this.name, callback => {
            return this.on((args: any) => callback(map(args)));
        });
    },

    get on(): IEventSubscription<any> {
        return <any>this;
    },

    get once(): IEventSubscription<any> {
        return callback => {
            // removed before the callback runs, since an async callback must still fire only once
            const listener = this.on(async (args: any) => {
                listener.remove();
                await invokeCallback(callback, args);
            });

            return listener;
        };
    },

    split<T>(splitter: (args: any) => Iterable<T>): IEvent<T> {
        return createEvent<T>(this.name, callback => {
            return this.on(async (args: any) => {
                for (const result of splitter(args)) {
                    await invokeCallback(callback, result);
                }
            });
        });
    }
};

function createEvent<TArgs>(name: string, subscription: IEventSubscription<TArgs>): IEvent<TArgs> {
    Object.defineProperty(subscription, "name", {
        writable: true,
        value: name
    });
    Object.setPrototypeOf(subscription, eventPrototype);
    return <IEvent<TArgs>>subscription;
}

async function invokeCallback<TArgs>(callback: EventCallback<TArgs>, args: TArgs): Promise<void> {
    const result = callback(args);
    if (isPromise(result)) {
        await result;
    }
}

function isPromise(value: any): value is Promise<void> {
    return value && (<Promise<void>>value).then !== undefined && (<Promise<void>>value).catch !== undefined;
}

/** Holds the callbacks subscribed to an event, and invokes each of them when the event is emitted. */
export class EventEmitter<TArgs = void> {
    private callbacks?: EventCallback<TArgs>[];
    readonly event: IEvent<TArgs>;

    constructor(name?: string, options?: IEventEmitterOptions) {
        this.event = createEvent(name || "emitter", callback => {
            if (this.callbacks === undefined) {
                this.callbacks = [];
            }

            this.callbacks.push(callback);
            this.callbackRegistered();

            if (this.callbacks.length === 1) {
                options?.onFirstListenerAdd?.();
            }

            return {
                remove: (): void => {
                    const index = this.callbacks!.indexOf(callback);

                    if (index > -1) {
                        this.callbacks!.splice(index, 1);
                        this.callbackUnregistered();

                        if (this.callbacks!.length === 0) {
                            options?.onLastListenerRemove?.();
                        }
                    }
                }
            };
        });
    }

    get count(): number {
        return this.callbacks?.length ?? 0;
    }

    async emit(args: TArgs): Promise<void> {
        if (this.callbacks === undefined) {
            return;
        }

        const promises: Promise<void>[] = [];

        [...this.callbacks].forEach(callback => {
            const promise = callback(args);
            if (isPromise(promise)) {
                promises.push(promise);
            }
        });

        if (promises.length) {
            const results = await Promise.all(promises.map(promise => promise.catch(error => error)));
            const errors = results.filter(result => result instanceof Error);

            if (errors.length) {
                return Promise.reject(errors);
            }
        }
    }

    protected callbackRegistered(): void {
    }

    protected callbackUnregistered(): void {
    }
}

/**
 * An event emitter that collects results from one or more wrapped events fired during a
 * `collectEvents` call, then re-emits a single aggregated result.
 *
 * `wrap` takes the event, an optional initializer for the first captured result, and an optional
 * callback that merges the event's arguments into the result each time it fires.
 *
 * @example
 * const emitter = new AggregateEventEmitter<string>("emitter");
 * emitter.wrap(event, () => "", (args, result) => result + args);
 *
 * await emitter.collectEvents(() => {
 *   // any firings of 'event' during this callback are merged into 'result'
 * });
 * // if 'event' fired at least once, the aggregate emitter now fires with 'result'
 */
export class AggregateEventEmitter<TArgs> extends EventEmitter<TArgs> implements IEventListener {
    private captured = 0;
    private readonly listeners: IEventListener[] = [];
    private result?: TArgs;

    async collectEvents(action: () => Promise<void> | void): Promise<void> {
        this.captured = 0;

        await action();

        if (this.captured > 0) {
            await this.emit(this.result!);
        }

        this.captured = -1;
    }

    remove(): void {
        this.listeners.forEach(listener => listener.remove());
        this.listeners.length = 0;
    }

    wrap<T>(event: IEvent<T>, initializeResult?: () => TArgs, merge?: (args: T, result: TArgs) => TArgs): void {
        this.listeners.push(event.on(args => {
            if (!this.isCollecting()) {
                return;
            }

            if (this.captured === 0 && initializeResult) {
                this.result = initializeResult();
            }

            this.captured++;

            if (merge) {
                this.result = merge(args, this.result!);
            }
        }));
    }

    private isCollecting(): boolean {
        return this.captured !== -1;
    }
}

/** Holds a value, and raises it each time another takes its place. Whoever makes one keeps it to itself, as only it may set the value, and hands it out as an `IObservableValue`. */
export class ObservableValue<T> implements IObservableValue<T> {
    private readonly changed: EventEmitter<T>;
    private current: T;

    constructor(name: string, value: T) {
        this.changed = new EventEmitter<T>(name);
        this.current = value;
    }

    get onChanged(): IEvent<T> { return this.changed.event; }
    get value(): T { return this.current; }

    set(value: T): void {
        if (Object.is(value, this.current)) {
            return;
        }

        this.current = value;
        void this.changed.emit(value);
    }
}
