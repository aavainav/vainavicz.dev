import { describe, expect, it } from "vitest";

import { createLayout, layoutSize } from "../src/shrub/layout";
import { toDistance } from "../src/shrub/route";

/** Every size of shrub the site might come to have. */
const counts = Array.from({ length: 12 }, (_, index) => index + 1);

describe("createLayout", () => {
    it("lays out the same shrub every time for the same number of modules", () => {
        expect(createLayout(6)).toEqual(createLayout(6));
    });

    it("gives each module a branch of its own, from the root to a tip inside the drawing", () => {
        for (const count of counts) {
            const { branches, root } = createLayout(count);
            const tips = branches.map(branch => branch.points[branch.points.length - 1]);

            expect(branches.map(branch => branch.points[0])).toEqual(counts.slice(0, count).map(() => root));
            expect(tips.every(({ x, y }) => x > 0 && x < layoutSize.width && y > 0 && y < layoutSize.height)).toBe(true);
        }
    });

    it("keeps the tips far enough apart to point at each one", () => {
        for (const count of counts) {
            const tips = createLayout(count).branches.map(branch => branch.points[branch.points.length - 1]);
            const gaps = tips.flatMap((tip, index) => tips.slice(index + 1).map(other => toDistance(tip, other)));

            expect(Math.min(...gaps)).toBeGreaterThan(24);
        }
    });

    it("says how far along each branch a star it passes is", () => {
        const { branches, stars } = createLayout(6);
        const shared = stars.filter(star => star.passes.length > 1);

        expect(shared.length).toBeGreaterThan(0);
        for (const { passes, point } of shared) {
            for (const { branch, fraction } of passes) {
                expect(toDistance(branches[branch].toPoint(fraction), point)).toBeCloseTo(0);
            }
        }
    });

    it("lays out a shrub with no branches for a site with no modules", () => {
        expect(createLayout(0).branches).toEqual([]);
    });
});
