import { createService, Singleton } from "@shrub/core";
import { IObservableValue, ObservableValue } from "@common/event-emitter";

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
    /** The keys of the services it registered, in the order it did; none if it has registered none, or other modules have replaced them all. */
    readonly services?: ReadonlyArray<string>;
    /** Where it is. */
    readonly status: ModuleStatus;
}

/** Defines the service holding where each of the site's modules is, as the loader loads them. */
export interface IModuleStatusService {
    /** Every module, in the order each was first heard of; changes each time one is first heard of, arrives, registers a service, loads or fails. */
    readonly entries: IObservableValue<ReadonlyArray<IModuleEntry>>;

    /** Every module the one named needs, and what those need in turn, by name: the nearest first, each one once. */
    getModuleDependencies: (name: string) => ReadonlyArray<string>;
    /** Records that a module arrived and was put in order: the modules it needs, when its import resolved, unless it came with the page, and which lifecycle methods it defines. */
    setArrived: (name: string, dependencies: ReadonlyArray<string>, arrivedAt?: number, lifecycleMethods?: ReadonlyArray<ModuleLifecycleMethod>) => void;
    /** Records that a module failed: the step, and what was thrown. */
    setFailed: (name: string, step: ModuleStep, error: unknown) => void;
    /** Records that a module loaded: it has configured. */
    setLoaded: (name: string) => void;
    /** Records that the download of a module main.tsx lists has begun, and its category, if it has one. */
    setLoading: (name: string, category?: string) => void;
    /** Records that a module registered the service with the key given, taking it from the module that registered it before, if another did. */
    setRegistered: (name: string, key: string) => void;
}

/** What went wrong, from what was thrown: an `Error`'s message and stack, else what it reads as. */
function toError(step: ModuleStep, error: unknown): IModuleError {
    return error instanceof Error ? { message: error.message, stack: error.stack, step } : { message: String(error), step };
}

/** Holds where each module is, an entry per module, replaced at each change; a module first heard of is added as loading. Kept in memory only: a reload loads the site afresh. */
@Singleton
export class ModuleStatusService implements IModuleStatusService {
    private readonly current = new ObservableValue<ReadonlyArray<IModuleEntry>>("module-entries-changed", []);

    get entries(): IObservableValue<ReadonlyArray<IModuleEntry>> { return this.current; }

    getModuleDependencies(name: string): ReadonlyArray<string> {
        const dependencies = new Map(this.current.value.map(entry => [entry.name, entry.dependencies]));
        const found = new Set([name]);

        // the loop goes on to each name added on the way, so it works outwards from the module named, and a loop of modules ends
        for (const module of found) {
            for (const needed of dependencies.get(module) ?? []) {
                found.add(needed);
            }
        }

        // the first is the module named, which isn't one it needs
        return [...found].slice(1);
    }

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

    setRegistered(name: string, key: string): void {
        const owner = this.current.value.find(entry => entry.services?.includes(key));
        if (owner?.name === name) {
            return;
        }

        const released = this.current.value.map(entry => {
            if (entry !== owner) {
                return entry;
            }

            const services = entry.services?.filter(service => service !== key);
            return { ...entry, services: services?.length ? services : undefined };
        });

        // both in one change, so a service is never seen with two modules, or with none
        this.update(name, entry => ({ ...entry, services: [...entry.services ?? [], key] }), released);
    }

    /** Sets the entries anew, a module's replaced with its change, or one added, loading, for a module not heard of before. */
    private update(name: string, change: (entry: IModuleEntry) => IModuleEntry, entries: ReadonlyArray<IModuleEntry> = this.current.value): void {
        const known = entries.find(entry => entry.name === name);
        const changed = change(known ?? { name, status: "loading" });
        this.current.set(known ? entries.map(entry => entry === known ? changed : entry) : [...entries, changed]);
    }
}
