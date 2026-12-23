import { createService, Singleton } from "@shrub/core";

import { ICatalogEntry } from "./service-catalog";

export const IServiceGraphService = createService<IServiceGraphService>("workbench-service-graph-service");

/** Defines the service laying the site's services out as a graph, for the panel's Services tab. */
export interface IServiceGraphService {
    /** Lays the entries out in columns, each listed top to bottom: a service that takes nothing in the first, any other one column past the furthest of those it takes; each column ordered so the lines between them cross as few as they can. */
    layOut: (entries: ReadonlyArray<ICatalogEntry>) => ICatalogEntry[][];
}

/** The average of the rows given, or Infinity for none, so a service nothing links to goes last. */
function toAverage(rows: ReadonlyArray<number>): number {
    return rows.length === 0 ? Infinity : rows.reduce((sum, row) => sum + row, 0) / rows.length;
}

/** A service's level: 0 if it takes nothing, else one past the furthest of those it takes. A key that isn't listed, or that leads back to a service on the way there, counts as nothing, so a loop ends. */
function toLevel(key: string, byKey: ReadonlyMap<string, ICatalogEntry>, path: ReadonlyArray<string>): number {
    const visited = [...path, key];
    const taken = (byKey.get(key)?.dependencies ?? []).filter(dependency => byKey.has(dependency) && !visited.includes(dependency));
    return taken.length === 0 ? 0 : 1 + Math.max(...taken.map(dependency => toLevel(dependency, byKey, visited)));
}

/** Each service's row in its column, by key. */
function toRows(columns: ReadonlyArray<ReadonlyArray<ICatalogEntry>>): ReadonlyMap<string, number> {
    return new Map(columns.flatMap(column => column.map((entry, row) => [entry.key, row] as const)));
}

/** The rows of the keys given, those not laid out passed over. */
function toRowsOf(keys: ReadonlyArray<string>, rows: ReadonlyMap<string, number>): number[] {
    return keys.filter(key => rows.has(key)).map(key => rows.get(key) ?? 0);
}

/** The column sorted by where each service's lines lead (`toTarget`), equals kept in the order registered. */
function toSorted(column: ReadonlyArray<ICatalogEntry>, toTarget: (entry: ICatalogEntry) => number): ICatalogEntry[] {
    return column
        .map((entry, index) => ({ entry, index, target: toTarget(entry) }))
        .sort((a, b) => (a.target === b.target ? 0 : a.target - b.target) || a.index - b.index)
        .map(item => item.entry);
}

/** Sorts every column but the first, left to right, by the rows of those its services take. */
function sortByTaken(columns: ReadonlyArray<ReadonlyArray<ICatalogEntry>>): ICatalogEntry[][] {
    return columns.reduce<ICatalogEntry[][]>((sorted, column, at) => {
        const rows = toRows(sorted);
        return [...sorted, at === 0 ? [...column] : toSorted(column, entry => toAverage(toRowsOf(entry.dependencies, rows)))];
    }, []);
}

/** Sorts the first column by the rows of the services that take each, those nothing takes last. */
function sortFirstByTakers(columns: ReadonlyArray<ReadonlyArray<ICatalogEntry>>): ICatalogEntry[][] {
    const rows = toRows(columns);
    const all = columns.flat();
    const first = toSorted(columns[0] ?? [], entry => toAverage(toRowsOf(all.filter(other => other.dependencies.includes(entry.key)).map(other => other.key), rows)));
    return [first, ...columns.slice(1).map(column => [...column])];
}

/** Lays the site's services out in levels, as vainavicz.dev's chart lays out modules, and orders each level to cross fewer lines. */
@Singleton
export class ServiceGraphService implements IServiceGraphService {
    layOut(entries: ReadonlyArray<ICatalogEntry>): ICatalogEntry[][] {
        if (entries.length === 0) {
            return [];
        }

        const byKey = new Map(entries.map(entry => [entry.key, entry]));
        const levels = entries.map(entry => toLevel(entry.key, byKey, []));
        const columns = Array.from({ length: Math.max(...levels) + 1 }, (_, level) => entries.filter((_, index) => levels[index] === level));

        // a sweep each way, as layered drawings do: each column level with what it takes, then the first level with
        // what takes it, then the rest again
        return sortByTaken(sortFirstByTakers(sortByTaken(columns)));
    }
}
