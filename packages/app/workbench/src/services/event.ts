import { createService, Singleton } from "@shrub/core";
import { IEvent, EventEmitter } from "@common/event-emitter";

export const IEventService = createService<IEventService>("workbench-event-service");

/** Defines an event a service raised, as the event service logs it. */
export interface IEventEntry {
    /** When it was raised, in milliseconds since the epoch. */
    readonly at: number;
    /** What it carried, in words, as the module that registered it puts it: `dark`, `2 records`. */
    readonly detail: string;
    /** Which event it is, counting from 1 for the first logged since the page loaded; it stays with the event as the oldest go. */
    readonly id: number;
    /** The event's own name: `theme-changed`. */
    readonly name: string;
    /** The key of the service that raised it: `workbench-theme-service`. */
    readonly service: string;
}

/** Defines the service logging the events the modules register, each time their services raise them. */
export interface IEventService {
    /** The events logged, oldest first: the last 200. */
    readonly entries: ReadonlyArray<IEventEntry>;
    /** Raised with each event as it is logged. */
    readonly onLogged: IEvent<IEventEntry>;

    /** Logs the event each time it is raised, under the service's key, with what it carried put in words by `describe`. */
    listen: <TValue>(service: string, event: IEvent<TValue>, describe: (value: TValue) => string) => void;
}

/** How many events are kept: the oldest goes as one more is logged. */
const kept = 200;

/** What an event carried, in words, or that it couldn't be put in words: a log must never stop what it logs. */
function toDetail<TValue>(describe: (value: TValue) => string, value: TValue): string {
    try {
        return describe(value);
    } catch {
        return "(not described)";
    }
}

/** Logs the events the modules register, the last 200, oldest first. It listens from the site's start, so it is each event's first listener, and a listener that throws would stop the ones after it: so `describe` is guarded. */
@Singleton
export class EventService implements IEventService {
    private count = 0;
    private current: ReadonlyArray<IEventEntry> = [];
    private readonly logged = new EventEmitter<IEventEntry>("event-logged");

    get entries(): ReadonlyArray<IEventEntry> { return this.current; }
    get onLogged(): IEvent<IEventEntry> { return this.logged.event; }

    listen<TValue>(service: string, event: IEvent<TValue>, describe: (value: TValue) => string): void {
        event(value => this.log(event.name, service, toDetail<TValue>(describe, value)));
    }

    private log(name: string, service: string, detail: string): void {
        this.count += 1;
        const entry: IEventEntry = { at: Date.now(), detail, id: this.count, name, service };
        this.current = [...this.current, entry].slice(-kept);
        void this.logged.emit(entry);
    }
}
