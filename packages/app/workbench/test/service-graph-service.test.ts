import { describe, expect, it } from "vitest";

import { ICatalogEntry, ServiceGraphService } from "../src/services";

/** An entry for a singleton service already created, taking the keys given. */
function createEntry(key: string, ...dependencies: string[]): ICatalogEntry {
    return { dependencies, isCreated: true, key, lifetime: "singleton" };
}

/** The keys of each column the graph service lays the entries out in. */
function layOut(...entries: ICatalogEntry[]): string[][] {
    return new ServiceGraphService().layOut(entries).map(column => column.map(entry => entry.key));
}

describe("ServiceGraphService", () => {
    it("puts a service that takes nothing in the first column, and any other one column past the furthest of those it takes", () => {
        expect(layOut(
            createEntry("area", "navigation"),
            createEntry("navigation", "router"),
            createEntry("router"),
            createEntry("status"),
            createEntry("sky", "navigation", "status")
        )).toEqual([["router", "status"], ["navigation"], ["area", "sky"]]);
    });

    it("orders each column level with the services its lines lead to, so fewer lines cross", () => {
        expect(layOut(createEntry("a"), createEntry("b"), createEntry("x", "b"), createEntry("y", "a"))).toEqual([["a", "b"], ["y", "x"]]);
    });

    it("puts the services nothing takes last in the first column, keeping equals in the order registered", () => {
        expect(layOut(createEntry("lonely-1"), createEntry("shared"), createEntry("lonely-2"), createEntry("user", "shared"))).toEqual([["shared", "lonely-1", "lonely-2"], ["user"]]);
    });

    it("counts a key that isn't listed as nothing", () => {
        expect(layOut(createEntry("a", "missing"))).toEqual([["a"]]);
    });

    it("lays out every service of a loop, and one that takes itself, and ends", () => {
        expect(layOut(createEntry("a", "b"), createEntry("b", "a"), createEntry("c", "c"))).toEqual([["c"], ["a", "b"]]);
    });

    it("lays out nothing for no services", () => {
        expect(layOut()).toEqual([]);
    });
});
