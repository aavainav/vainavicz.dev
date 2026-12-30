import { describe, expect, it } from "vitest";

import { createSky, skySize } from "../src/map/sky";

const points = createSky().flatMap(specks => specks.points);

describe("createSky", () => {
    it("has fewer specks the brighter they are", () => {
        const sky = createSky();

        expect(sky.map(specks => specks.points.length)).toEqual([205, 134, 78, 36]);
        expect(sky.map(({ opacity }) => opacity)).toEqual([0.14, 0.3, 0.6, 0.95]);
    });

    it("scatters them over the whole sky", () => {
        // a grid of nine parts, which would hold 50 each if they were spread evenly
        const counts = Array.from({ length: 9 }, (_, part) => points.filter(({ x, y }) =>
            Math.floor(x / skySize.width * 3) + Math.floor(y / skySize.height * 3) * 3 === part).length);

        expect(counts.reduce((sum, count) => sum + count, 0)).toBe(points.length);
        expect(Math.min(...counts)).toBeGreaterThan(25);
    });

    it("is the same every time", () => {
        expect(createSky()).toEqual(createSky());
    });
});
