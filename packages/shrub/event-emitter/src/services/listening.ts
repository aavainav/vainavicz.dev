import { createService, Singleton } from "@shrub/core";
import { IEvent, IEventListener, IObservableValue, EventEmitter, ObservableValue } from "@common/event-emitter";

export const IListeningService = createService<IListeningService>("event-emitter-listening-service");

/** Defines one of the demo's listeners. */
export interface IDemoListener {
    /** When it hears the event, in words. */
    readonly hears: string;
    /** The way it listens, as the package names it: `once`. */
    readonly name: string;
    /** How many times it has heard the event. */
    readonly times: number;
}

/** Defines the service behind the demo: one event, and a listener for each way of listening to it. */
export interface IListeningService {
    /** Every listener, in the order the demo lists them; changes each time one hears the event, and as they start afresh. */
    readonly listeners: IObservableValue<ReadonlyArray<IDemoListener>>;

    /** Starts every listener afresh, having heard nothing, until what it answers is removed. */
    listen: () => IEventListener;
    /** Raises the event. */
    raise: () => void;
}

/** Defines a way of listening. */
interface IWay {
    /** When it hears the event, in words. */
    readonly hears: string;
    /** Its name, as the package has it. */
    readonly name: string;

    /** Listens to the event given, this way. */
    listen: (event: IEvent<number>, callback: () => void) => IEventListener;
}

/** The ways of listening the demo has, those of the page's sample. */
const ways: ReadonlyArray<IWay> = [
    { hears: "Every time", name: "on", listen: (event, callback) => event.on(callback) },
    { hears: "The first time only", name: "once", listen: (event, callback) => event.once(callback) },
    { hears: "Every second time", name: "filter", listen: (event, callback) => event.filter(count => count % 2 === 0).on(callback) },
    { hears: "Once it goes quiet", name: "debounce", listen: (event, callback) => event.debounce(500).on(callback) }
];

/** Raises the demo's event, with how many times it has been raised, and counts how often each way of listening hears it. */
@Singleton
export class ListeningService implements IListeningService {
    private count = 0;
    private readonly heard = new ObservableValue<ReadonlyArray<IDemoListener>>("listeners-changed", ways.map(({ hears, name }) => ({ hears, name, times: 0 })));
    private readonly raised = new EventEmitter<number>("demo-raised");

    get listeners(): IObservableValue<ReadonlyArray<IDemoListener>> { return this.heard; }

    listen(): IEventListener {
        this.count = 0;
        this.update(listener => ({ ...listener, times: 0 }));

        const listening = ways.map(({ listen, name }) => listen(this.raised.event, () => {
            this.update(listener => listener.name === name ? { ...listener, times: listener.times + 1 } : listener);
        }));
        return { remove: () => listening.forEach(listener => listener.remove()) };
    }

    raise(): void {
        this.count += 1;
        void this.raised.emit(this.count);
    }

    /** Replaces every listener with its change. */
    private update(change: (listener: IDemoListener) => IDemoListener): void {
        this.heard.set(this.heard.value.map(change));
    }
}
