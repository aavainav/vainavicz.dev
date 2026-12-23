import { createService, IInjectable, IServiceCollection, Scoped } from "@shrub/core";
import * as zod from "zod";

export const IServiceCatalogService = createService<IServiceCatalogService>("workbench-service-catalog-service");

/** How long an instance of a service lives, as shrub names it, as a schema to check what shrub keeps. */
const lifetimeSchema = zod.enum(["instance", "scoped", "singleton", "transient"]);

/** How long an instance of a service lives: `instance`, created before it was registered; `scoped`, one per scope; `singleton`, one for the site; `transient`, a new one each time it is asked for. */
export type Lifetime = zod.infer<typeof lifetimeSchema>;

/** Defines a service in the catalog: a registration in shrub's service collection. */
export interface ICatalogEntry {
    /** The keys of the services its class's constructor takes, in the order it takes them; none for a service registered as an instance or with a factory. */
    readonly dependencies: ReadonlyArray<string>;
    /** True once shrub has created it: an instance as it is registered, a scoped or singleton service the first time it is asked for; never a transient one, which is created anew each time and not kept. */
    readonly isCreated: boolean;
    /** Its key: `workbench-theme-service`. */
    readonly key: string;
    /** How long an instance of it lives. */
    readonly lifetime: Lifetime;
}

/** Defines the catalog of the site's services, read from shrub's service collection, for the bottom panel. */
export interface IServiceCatalogService {
    /** Answers every service registered, in the order registered, or `undefined` when shrub keeps them in a way the catalog can't read. */
    getEntries: () => ReadonlyArray<ICatalogEntry> | undefined;
}

/** The collection's own maps, which shrub keeps protected: the registrations, and the instances created, each by key. */
const collectionSchema = zod.object({
    instances: zod.instanceof(Map),
    services: zod.instanceof(Map)
});

/** An injectable, as shrub makes one: a function that carries its key. */
const injectableSchema = zod.custom<IInjectable<unknown>>(value => typeof value === "function" && typeof Reflect.get(value, "key") === "string");

/** What shrub keeps on a service's class: the injectable each parameter of its constructor takes, by position. */
const dependenciesSchema = zod.record(zod.string(), injectableSchema);

/** A registration, as far as the catalog reads it: its lifetime, and the class shrub creates it from, unless it was registered as an instance or with a factory. */
const registrationSchema = zod.object({
    ctor: zod.custom<object>(value => typeof value === "function").optional(),
    scope: lifetimeSchema
});

/** The catalog's entry for the registration shrub keeps under `key`, or `undefined` for one it can't read. */
function toEntry(key: unknown, registration: unknown, instances: Map<unknown, unknown>): ICatalogEntry | undefined {
    const parsed = registrationSchema.safeParse(registration);
    // shrub's parameter decorators keep what a class takes on the class itself; a class that takes nothing has nothing kept
    const dependencies = dependenciesSchema.safeParse((parsed.data?.ctor && Reflect.get(parsed.data.ctor, "__dependencies")) ?? {});
    if (typeof key !== "string" || !parsed.success || !dependencies.success) {
        return undefined;
    }

    return {
        // the positions are integer keys, which an object lists in ascending order
        dependencies: Object.values(dependencies.data).map(injectable => injectable.key),
        isCreated: instances.has(key),
        key,
        lifetime: parsed.data.scope
    };
}

/** Reads the site's services from shrub's service collection. @shrub/core has no public way to list them, so it reads what the collection keeps protected and what shrub keeps on each class; all of it is checked, so an update to @shrub/core that changes them answers `undefined` rather than wrong entries. Scoped, not a singleton: it takes the service collection, which shrub registers scoped, and shrub lets only a scoped or transient service take a scoped one; the site makes no scopes, so there is one catalog, kept as a singleton would be. */
@Scoped
export class ServiceCatalogService implements IServiceCatalogService {
    constructor(
        @IServiceCollection private readonly services: IServiceCollection) {
    }

    getEntries(): ReadonlyArray<ICatalogEntry> | undefined {
        const collection = collectionSchema.safeParse(this.services);
        if (!collection.success) {
            return undefined;
        }

        const entries = [...collection.data.services].map(([key, registration]) => toEntry(key, registration, collection.data.instances));
        return entries.every(entry => entry !== undefined) ? entries : undefined;
    }
}
