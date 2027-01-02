import { describe, expect, it } from "vitest";

import { createSmallSun } from "../src/drawings/small-sun";

describe("createSmallSun", () => {
    const { circles, lines, stars } = createSmallSun({ x: 100, y: 200 });

    it("draws its disc, which hides the stars behind it", () => {
        expect(circles).toEqual([{ isFilled: true, opacity: 1, radius: 9, width: 1.6, x: 100, y: 200 }]);
        expect(stars).toEqual([]);
    });

    it("draws twelve rays round it, pointing away from it, long and short in turn", () => {
        const ends = lines.map(({ points }) => points.map(({ x, y }) => Math.hypot(x - 100, y - 200)));
        const angles = lines.map(({ points }) => points.map(({ x, y }) => (Math.round(Math.atan2(y - 200, x - 100) * 180 / Math.PI) + 360) % 360));

        expect(angles).toEqual(Array.from({ length: 12 }, (_, index) => [index * 30, index * 30]));
        ends.forEach(([from, to], index) => {
            expect(from).toBeCloseTo(13, 5);
            expect(to).toBeCloseTo(index % 2 === 0 ? 19 : 16.5, 5);
        });
        expect(lines.map(({ opacity }) => opacity)).toEqual(lines.map((_, index) => index % 2 === 0 ? 0.9 : 0.6));
        expect(lines.filter(({ width }) => width !== 1.3)).toEqual([]);
    });
});
