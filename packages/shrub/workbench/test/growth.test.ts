import { describe, expect, it } from "vitest";

import { IBranchGrowth, seedling, toFinished, toLoading, toNext } from "../src/shrub/growth";

/** The branch, some seconds on, a frame at a time. */
function toLater(branch: IBranchGrowth, seconds: number, isPointedAt = false): IBranchGrowth {
    return Array.from({ length: Math.round(seconds * 50) }).reduce<IBranchGrowth>(next => toNext(next, 0.02, isPointedAt, false), branch);
}

describe("toNext", () => {
    it("leaves a branch whose module hasn't started where it is", () => {
        expect(toLater(seedling, 10).grown).toBe(0);
    });

    it("creeps on while the module loads, however long it takes, but stops short of the tip", () => {
        const soon = toLater(toLoading(seedling), 1);
        const late = toLater(soon, 120);

        expect(soon.grown).toBeGreaterThan(0);
        expect(late.grown).toBeGreaterThan(soon.grown);
        expect(late.grown).toBeLessThanOrEqual(0.92);
        expect(late.age).toBeUndefined();
    });

    it("sweeps in to its tip as the module finishes, however little it had grown, and has its star only then", () => {
        const sweeping = toLater(toFinished(seedling), 0.06);
        expect(sweeping.grown).toBeLessThan(1);
        expect(sweeping.age).toBeUndefined();

        const arrived = toLater(sweeping, 0.1);
        expect(arrived.grown).toBe(1);
        expect(arrived.age).toBeDefined();
    });

    it("is most of the way to its tip within a few seconds of loading", () => {
        expect(toLater(toLoading(seedling), 3).grown).toBeGreaterThan(0.75);
    });

    it("stays at the tip if its module is said to be loading again", () => {
        const arrived = toLater(toFinished(seedling), 3);

        expect(toLoading(arrived)).toBe(arrived);
    });

    it("lights a branch pointed at once it is at its tip, and not before", () => {
        expect(toLater(toLoading(seedling), 1, true).glow).toBe(0);
        expect(toLater(toFinished(seedling), 5, true).glow).toBe(1);
    });

    it("lights at once for a visitor who asked for less motion", () => {
        expect(toNext(toLater(toFinished(seedling), 3), 0.02, true, true).glow).toBe(1);
    });
});
