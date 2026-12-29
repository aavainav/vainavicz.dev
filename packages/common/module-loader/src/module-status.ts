import { createService, Singleton } from "@shrub/core";
import { IEvent, EventEmitter } from "@common/event-emitter";

export const IModuleStatusService = createService<IModuleStatusService>("module-status-service");

/** One of shrub's lifecycle methods that the loader calls as it loads a module. */
export type ModuleLifecycleMethod = "configure" | "configureServices" | "initialize";

/** Where a module is: `loading` from the start of its download until it has configured, then `loaded`; or `failed`, at any step. */
export type ModuleStatus = "failed" | "loaded" | "loading";

/** The step a module failed at: its `import` (downloading it, or putting it in order after the modules it needs), or one of shrub's lifecycle methods. */
export type ModuleStep = "import" | ModuleLifecycleMethod;

/** Defines what went wrong with a module. */
export interface IModuleError {
    /** What was thrown, in words. */
    readonly message: string;
    /** Where it was thrown, when what was thrown was an `Error`. */
    readonly stack?: string;
    /** The step it was thrown at. */
    readonly step: ModuleStep;
}

/** Defines a module, as the loader records it. */
export interface IModuleEntry {
    /** When its bootstrapper's import resolved, in ms since the page started (`performance.now()`); none for a module of the main bundle, one that came in another's chunk, or one yet to arrive. */
    readonly arrivedAt?: number;
    /** What kind of module it is, if its bootstrapper says. */
    readonly category?: string;
    /** The names of the modules it needs, in the order it lists them; none until it is put in order, as its bootstrapper names only it. */
    readonly dependencies?: ReadonlyArray<string>;
    /** What went wrong, once it has failed. */
    readonly error?: IModuleError;
    /** Whether main.tsx lists it, by a bootstrapper; none for a module that came with the main bundle, or only in another's chunk. */
    readonly isListed?: boolean;
    /** Which of the lifecycle methods the loader calls it defines, in the order they run; empty if it defines none, and not known until it is put in order. */
    readonly lifecycleMethods?: ReadonlyArray<ModuleLifecycleMethod>;
    /** Its name: `workspace`. */
    readonly name: string;
    /** Where it is. */
    readonly status: ModuleStatus;
}

/** Defines the service holding where each of the site's modules is, as the loader loads them. */
export interface IModuleStatusService {
    /** Every module, in the order each was first heard of. */
    readonly entries: ReadonlyArray<IModuleEntry>;
    /** Raised with a module's entry each time it changes. */
    readonly onChanged: IEvent<IModuleEntry>;

    /** Records that a module arrived and was put in order: the modules it needs, when its import resolved, unless it came with the page, and which lifecycle methods it defines. */
    setArrived: (name: string, dependencies: ReadonlyArray<string>, arrivedAt?: number, lifecycleMethods?: ReadonlyArray<ModuleLifecycleMethod>) => void;
    /** Records that a module failed: the step, and what was thrown. */
    setFailed: (name: string, step: ModuleStep, error: unknown) => void;
    /** Records that a module loaded: it has configured. */
    setLoaded: (name: string) => void;
    /** Records that the download of a module main.tsx lists has begun, and its category, if it has one. */
    setLoading: (name: string, category?: string) => void;
}

/** What went wrong, from what was thrown: an `Error`'s message and stack, else what it reads as. */
function toError(step: ModuleStep, error: unknown): IModuleError {
    return error instanceof Error ? { message: error.message, stack: error.stack, step } : { message: String(error), step };
}

/** Holds where each module is, an entry per module, replaced at each change; a module first heard of is added as loading. Kept in memory only: a reload loads the site afresh. */
@Singleton
export class ModuleStatusService implements IModuleStatusService {
    private readonly changed = new EventEmitter<IModuleEntry>("module-status-changed");
    private current: ReadonlyArray<IModuleEntry> = [];

    get entries(): ReadonlyArray<IModuleEntry> { return this.current; }
    get onChanged(): IEvent<IModuleEntry> { return this.changed.event; }

    setArrived(name: string, dependencies: ReadonlyArray<string>, arrivedAt?: number, lifecycleMethods?: ReadonlyArray<ModuleLifecycleMethod>): void {
        this.update(name, entry => ({ ...entry, arrivedAt, dependencies, lifecycleMethods }));
    }

    setFailed(name: string, step: ModuleStep, error: unknown): void {
        this.update(name, entry => ({ ...entry, error: toError(step, error), status: "failed" }));
    }

    setLoaded(name: string): void {
        this.update(name, entry => ({ ...entry, status: "loaded" }));
    }

    setLoading(name: string, category?: string): void {
        this.update(name, entry => ({ ...entry, category, isListed: true, status: "loading" }));
    }

    /** Replaces a module's entry with its change, or adds one, loading, for a module not heard of before; and raises it. */
    private update(name: string, change: (entry: IModuleEntry) => IModuleEntry): void {
        const known = this.current.find(entry => entry.name === name);
        const changed = change(known ?? { name, status: "loading" });
        this.current = known ? this.current.map(entry => entry === known ? changed : entry) : [...this.current, changed];
        void this.changed.emit(changed);
    }
}
