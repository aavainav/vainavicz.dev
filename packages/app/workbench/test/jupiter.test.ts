import { describe, expect, it } from "vitest";

import { ILine, IPart } from "../src/drawings/drawing";
import { createJupiter, createJupiterParts } from "../src/drawings/jupiter";

const counts = [1, 2, 3, 4, 5, 6, 7, 12, 20];
/** Where the handoff's Jupiter has the names, for one to six modules: how far across, how far down, and the side. */
const labels = [
    [[824.3, 172, 0.5]],
    [[824.3, 172, 0.5], [446.8, 385.9, -0.5]],
    [[824.3, 172, 0.5], [425.5, 239.5, -0.5], [769.5, 453.3, 0.5]],
    [[514.4, 116.2, -0.5], [824.3, 172, 0.5], [446.8, 385.9, -0.5], [769.5, 453.3, 0.5]],
    [[514.4, 116.2, -0.5], [824.3, 172, 0.5], [858.5, 310.3, 0.5], [446.8, 385.9, -0.5], [769.5, 453.3, 0.5]],
    [[514.4, 116.2, -0.5], [824.3, 172, 0.5], [425.5, 239.5, -0.5], [858.5, 310.3, 0.5], [446.8, 385.9, -0.5], [769.5, 453.3, 0.5]]
];

/** The lines of a part drawn as one kind of cloud is, by its opacity and width. */
function findLines({ lines }: IPart, opacity: number, width: number): ReadonlyArray<ILine> {
    return lines.filter(line => line.opacity === opacity && line.width === width);
}

/** How far down the drawing a line is where it passes a point, going by the two of its own points on either side. */
function toHeightAt({ points }: ILine, x: number): number {
    const next = points.findIndex(point => point.x >= x);
    const [from, to] = [points[next - 1], points[next]];
    return from.y + (to.y - from.y) * (x - from.x) / (to.x - from.x);
}

describe("createJupiterParts", () => {
    it("draws a part for each module, and none for no modules", () => {
        expect(createJupiterParts(0)).toEqual([]);

        for (const count of counts) {
            const parts = createJupiterParts(count);

            expect(parts).toHaveLength(count);
            // a band has at least its two sides and two lines of cloud
            expect(parts.filter(({ lines }) => lines.length < 4)).toEqual([]);
        }
    });

    it("draws the same planet each time", () => {
        for (const count of counts) {
            expect(createJupiterParts(count)).toEqual(createJupiterParts(count));
        }
    });

    it("puts the names where the handoff's Jupiter has them, up to six modules", () => {
        labels.forEach((expected, index) => {
            const parts = createJupiterParts(index + 1);

            parts.forEach(({ label }, part) => {
                const [x, y, side] = expected[part];
                expect(Math.abs(label.x - x)).toBeLessThan(0.06);
                expect(Math.abs(label.y - y)).toBeLessThan(0.06);
                expect(label.side).toBe(side);
            });
        });
    });

    it("shares out the same lines among one to six modules", () => {
        const totals = [1, 2, 3, 4, 5, 6].map(count => createJupiterParts(count).flatMap(({ lines }) => lines).length);

        // the number of lines in the handoff's file
        expect(totals).toEqual([96, 96, 96, 96, 96, 96]);
    });

    it("keeps every line on the planet", () => {
        for (const count of counts) {
            const points = createJupiterParts(count).flatMap(({ lines }) => lines).flatMap(line => line.points);

            expect(points.filter(({ x, y }) => Math.hypot(x - 640, y - 286) > 200.001)).toEqual([]);
        }
    });

    it("leaves room for a line of text between two names on the same side, up to forty modules", () => {
        for (const count of [...counts, 40]) {
            for (const side of [-0.5, 0.5]) {
                const heights = createJupiterParts(count).map(({ label }) => label).filter(label => label.side === side).map(({ y }) => y);

                expect(heights.slice(1).filter((height, index) => height - heights[index] < 16)).toEqual([]);
            }
        }
    });

    it("draws the storm whole, in one part", () => {
        for (const count of counts) {
            const storms = createJupiterParts(count).map(part => findLines(part, 1, 2).filter(({ points }) => points.length === 31 && points[0].x > 700));

            expect(storms.filter(lines => lines.length > 0)).toHaveLength(1);
        }
    });

    it("keeps the hooks inside one band past six modules", () => {
        for (const count of [7, 9, 12, 16, 20]) {
            const parts = createJupiterParts(count);
            const hooked = parts.flatMap((part, index) => findLines(part, 0.9, 1.3).length > 0 ? [index] : []);
            const [top, bottom] = [parts[hooked[0]], parts[hooked[0] + 1]].map(part => findLines(part, 1, 1.8)[0]);
            // the edges stop just short of the rim, so the hooks are measured up to there
            const points = findLines(parts[hooked[0]], 0.9, 1.3).flatMap(line => line.points).filter(({ x }) => Math.abs(x - 640) < 185);

            expect(hooked).toHaveLength(1);
            expect(points.filter(({ x, y }) => y < toHeightAt(top, x) || y > toHeightAt(bottom, x))).toEqual([]);
        }
    });
});

describe("createJupiter", () => {
    const { core, createParts, name, scenery, sky } = createJupiter();

    it("puts Shrub in the middle of the planet and the app's name below it", () => {
        expect(core.disc).toMatchObject({ isFilled: true, radius: 46, x: 640, y: 286 });
        expect(core.halo.filter(({ radius }) => radius <= core.disc.radius)).toEqual([]);
        expect(name).toEqual({ x: 640, y: 600 });
    });

    it("has four moons, clear of the planet", () => {
        const moons = scenery.circles.filter(({ isFilled }) => isFilled);

        expect(moons.map(({ radius, x, y }) => [x, y, radius])).toEqual([[400, 122, 13], [916, 240, 10], [884, 462, 9], [352, 314, 7]]);
        expect(moons.filter(({ radius, x, y }) => Math.hypot(x - 640, y - 286) < 200 + radius)).toEqual([]);
    });

    it("keeps the sky, with the crosses on its bright stars, apart from the moons", () => {
        expect(sky.circles).toEqual([]);
        expect(sky.lines.filter(({ opacity }) => opacity !== 0.8)).toEqual([]);
        expect(scenery.stars).toEqual([]);
        // the shade of a moon is inside it
        expect(scenery.lines.flatMap(({ points }) => points).filter(({ x, y }) => !scenery.circles.some(circle => Math.hypot(x - circle.x, y - circle.y) < circle.radius))).toEqual([]);
    });

    it("draws the parts for the number of modules it is given", () => {
        expect(createParts(3)).toEqual(createJupiterParts(3));
    });
});
