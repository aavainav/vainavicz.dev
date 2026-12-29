import { describe, expect, it } from "vitest";

import { createMoon } from "../src/drawings/moon";

describe("createMoon", () => {
    it("draws its disc, which hides the stars behind it, then its craters, sized to the moon", () => {
        const { circles, stars } = createMoon({ craters: [{ radius: 0.2, x: 0.3, y: -0.5 }], radius: 10, x: 100, y: 200 });

        expect(circles).toEqual([
            { isFilled: true, opacity: 1, radius: 10, width: 1.5, x: 100, y: 200 },
            { isFilled: false, opacity: 0.55, radius: 2, width: 0.9, x: 103, y: 195 }
        ]);
        expect(stars).toEqual([]);
    });

    it("shades it inside its edge, with fewer curves on a smaller moon", () => {
        const [large, small] = [13, 7].map(radius => createMoon({ craters: [], radius, x: 0, y: 0 }).lines);

        expect([large.length, small.length]).toEqual([3, 2]);
        expect(large.flatMap(({ points }) => points).filter(({ x, y }) => Math.hypot(x, y) > 11.001 || y < 0)).toEqual([]);
    });
});
