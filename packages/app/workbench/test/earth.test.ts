import { describe, expect, it } from "vitest";

import { createEarth, createEarthParts } from "../src/drawings/earth";
import { ILine, IPart, IPoint } from "../src/models/drawing";

const counts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 20, 24];
const pastSix = counts.filter(count => count > 6);
/** The names beside the six belts of the handoff's Earth: how far across, how far down, and the side. */
const beltLabels = [[531, 111.4, -0.5], [806.6, 155.9, 0.5], [432.6, 228.5, -0.5], [854.1, 313.5, 0.5], [455.9, 393.2, -0.5], [761.4, 453.7, 0.5]];
/** Which of those names each number of modules has, from one to six. */
const named = [[1], [1, 4], [1, 2, 5], [0, 1, 4, 5], [0, 1, 3, 4, 5], [0, 1, 2, 3, 4, 5]];

/** How far a point is from the planet's middle. */
function toDistance({ x, y }: IPoint): number {
    return Math.hypot(x - 640, y - 286);
}

/** Where a place on the Earth is in the drawing, from its latitude and longitude in degrees. */
function toPoint(latitude: number, longitude: number): IPoint {
    const [up, across, tilt] = [latitude, longitude + 36, 14].map(angle => angle * Math.PI / 180);
    return {
        x: 640 + 196 * Math.cos(up) * Math.sin(across),
        y: 286 - 196 * (Math.sin(up) * Math.cos(tilt) - Math.cos(up) * Math.cos(across) * Math.sin(tilt))
    };
}

/** The latitude of a point on the side of the Earth facing us, in degrees. */
function toLatitude({ x, y }: IPoint): number {
    const tilt = 14 * Math.PI / 180;
    const [across, up] = [(x - 640) / 196, (286 - y) / 196];
    const towards = Math.sqrt(Math.max(0, 1 - across * across - up * up));
    return Math.asin(up * Math.cos(tilt) + towards * Math.sin(tilt)) * 180 / Math.PI;
}

/** How far a point is from the nearest point of some lines. */
function toNearest(lines: ReadonlyArray<ILine>, { x, y }: IPoint): number {
    return Math.min(...lines.flatMap(({ points }) => points).map(point => Math.hypot(point.x - x, point.y - y)));
}

/** The coasts among the lines of some parts. */
function findCoasts(parts: ReadonlyArray<IPart>): ReadonlyArray<ILine> {
    return parts.flatMap(({ lines }) => lines).filter(({ width }) => width === 1.5);
}

/** The level lines on the land among the lines of some parts. */
function findLevels(parts: ReadonlyArray<IPart>): ReadonlyArray<ILine> {
    return parts.flatMap(({ lines }) => lines).filter(({ width }) => width === 1);
}

/** How long some lines are together. */
function toLength(lines: ReadonlyArray<ILine>): number {
    return lines.reduce((total, { points }) => total + points.slice(1).reduce((sum, { x, y }, index) => sum + Math.hypot(x - points[index].x, y - points[index].y), 0), 0);
}

describe("createEarthParts", () => {
    it("draws a part for each module, and none for no modules", () => {
        expect(createEarthParts(0)).toEqual([]);

        for (const count of counts) {
            const parts = createEarthParts(count);

            expect(parts).toHaveLength(count);
            // a band has at least its two sides
            expect(parts.filter(({ lines }) => lines.filter(({ width }) => width === 2).length < 2)).toEqual([]);
        }
    });

    it("draws the same planet each time", () => {
        for (const count of counts) {
            expect(createEarthParts(count)).toEqual(createEarthParts(count));
        }
    });

    it("puts the names where the handoff's Earth has them, up to six modules", () => {
        named.forEach((belts, index) => {
            const names = createEarthParts(index + 1).map(({ label }) => [Number(label.x.toFixed(1)), Number(label.y.toFixed(1)), label.side]);

            expect(names).toEqual(belts.map(belt => beltLabels[belt]));
        });
    });

    it("keeps every line on the planet", () => {
        for (const count of counts) {
            const points = createEarthParts(count).flatMap(({ lines }) => lines).flatMap(line => line.points);

            expect(points.filter(point => toDistance(point) > 196.001)).toEqual([]);
        }
    });

    it("has the coasts where they are on the Earth", () => {
        const coasts = findCoasts(createEarthParts(6));

        // Lisbon, Dakar, Cape Town, Recife, New York, Miami and Reykjavik
        for (const [latitude, longitude] of [[38.7, -9.4], [14.7, -17.4], [-33.9, 18.4], [-8, -34.9], [40.6, -74], [25.8, -80.1], [64.1, -22]]) {
            expect(toNearest(coasts, toPoint(latitude, longitude))).toBeLessThan(5);
        }
    });

    it("marks the land with level lines, and not the sea", () => {
        const levels = findLevels(createEarthParts(6));

        // the middle of Brazil, the Sahara, Canada, Poland and Angola
        for (const [latitude, longitude] of [[-10, -52], [22, 10], [54, -100], [50, 20], [-14, 18]]) {
            expect(toNearest(levels, toPoint(latitude, longitude))).toBeLessThan(10);
        }
        // the Atlantic, north and south, the Caribbean, and the Gulf of Guinea
        for (const [latitude, longitude] of [[42, -40], [24, -45], [-26, -15], [15, -72], [0, -8]]) {
            expect(toNearest(levels, toPoint(latitude, longitude))).toBeGreaterThan(14);
        }
    });

    it("has as many level lines as the handoff's Earth in every belt but the first, whose file leaves some out", () => {
        const counted = createEarthParts(6).map(part => findLevels([part]).length);

        // the file has 44 in the first
        expect(counted).toEqual([49, 25, 23, 14, 13, 3]);
    });

    it("keeps each level line to one latitude, four degrees from the next, and from coast to coast", () => {
        for (const count of [6, 12]) {
            const parts = createEarthParts(count);
            const coasts = findCoasts(parts);

            for (const { points } of findLevels(parts)) {
                const latitude = 4 * Math.round((toLatitude(points[10 % points.length]) + 2) / 4) - 2;
                expect(points.filter(point => Math.abs(toLatitude(point) - latitude) > 0.01)).toEqual([]);

                // one that goes over the edge of the planet stops within a step of it
                for (const end of [points[0], points[points.length - 1]]) {
                    expect(toNearest(coasts, end) < 3 || toDistance(end) > 180).toBe(true);
                }
            }
        }
    });

    it("has the clouds where the handoff's Earth has them", () => {
        const clouds = createEarthParts(6).map(({ lines }) => lines.filter(({ width }) => width === 1.2));

        expect(clouds.map(lines => lines.length)).toEqual([0, 2, 1, 0, 2, 0]);
        // where each starts, its first crest and trough, and where it ends
        for (const places of [
            [[34, -39], [35.6, -34.7], [32.4, -28.2], [32.4, -13]],
            [[14, -57], [15.6, -52], [12.4, -44.5], [12.4, -27]],
            [[-32, -47], [-30.4, -42], [-33.6, -34.5], [-33.6, -17]],
            [[44, -33], [45.6, -29.3], [42.4, -23.8], [42.4, -11]],
            [[-44, -67], [-42.4, -61.3], [-45.6, -52.8], [-45.6, -33]]
        ]) {
            for (const [latitude, longitude] of places) {
                expect(toNearest(clouds.flat(), toPoint(latitude, longitude))).toBeLessThan(2);
            }
        }
    });

    it("draws the coasts strongest, then the clouds, then the level lines", () => {
        for (const count of [6, 12]) {
            const lines = createEarthParts(count).flatMap(part => part.lines);

            expect([1.5, 1.2, 1].map(width => [...new Set(lines.filter(line => line.width === width).map(({ opacity }) => opacity))])).toEqual([[1], [0.65], [0.5]]);
        }
    });

    it("draws the same coasts, land and clouds however many modules there are", () => {
        const [widths, lengths] = [[1.5, 1, 1.2], [2400, 2900, 300]];
        const sums = counts.map(count => widths.map(width => toLength(createEarthParts(count).flatMap(({ lines }) => lines).filter(line => line.width === width))));

        sums.forEach(sum => sum.forEach((length, index) => {
            expect(length).toBeGreaterThan(lengths[index]);
            // a line cut at more edges has a few more steps, as each piece runs on to the next
            expect(length / sums[5][index]).toBeCloseTo(1, 1);
        }));
    });

    it("keeps each line in its own band past six modules, to within a step", () => {
        for (const count of pastSix) {
            createEarthParts(count).forEach(({ lines }, index) => {
                // the height on the planet's rim of each latitude, from 1 at its top to -1 at its bottom
                const heights = lines.filter(({ width }) => width !== 1.8 && width !== 2).flatMap(({ points }) => points)
                    .map(point => Math.sin(toLatitude(point) * Math.PI / 180) / Math.cos(14 * Math.PI / 180));

                // a step is at most a degree, which is 0.018 here
                expect(heights.filter(height => index > 0 && height > 1 - 2 * index / count + 0.019)).toEqual([]);
                expect(heights.filter(height => index < count - 1 && height < 1 - 2 * (index + 1) / count - 0.019)).toEqual([]);
            });
        }
    });

    it("makes the bands as high as each other past six modules", () => {
        for (const count of pastSix) {
            const sides = createEarthParts(count).map(({ lines }) => lines.find(({ width }) => width === 2)!.points.map(({ y }) => y));

            sides.forEach((heights, index) => {
                // the rim is drawn in half degrees, which are at most 1.8 apart
                expect(Math.abs(Math.min(...heights) - (90 + 392 * index / count))).toBeLessThan(1.8);
                expect(Math.abs(Math.max(...heights) - (90 + 392 * (index + 1) / count))).toBeLessThan(1.8);
            });
        }
    });

    it("leaves room for a line of text between two names on the same side, up to twenty-four modules", () => {
        for (const count of counts) {
            for (const side of [-0.5, 0.5]) {
                const heights = createEarthParts(count).map(({ label }) => label).filter(label => label.side === side).map(({ y }) => y);

                expect(heights.slice(1).filter((height, index) => height - heights[index] < 16)).toEqual([]);
            }
        }
    });
});

describe("createEarth", () => {
    const { core, createParts, name, scenery, sky } = createEarth();

    it("puts Shrub in the middle of the planet and the app's name below it", () => {
        expect(core.disc).toMatchObject({ isFilled: true, radius: 46, x: 640, y: 286 });
        expect(core.halo.map(({ radius }) => radius)).toEqual([53, 53]);
        expect(name).toEqual({ x: 640, y: 600 });
    });

    it("has the Moon, with its five craters, clear of the planet", () => {
        const [moon, ...craters] = scenery.circles;

        expect(moon).toMatchObject({ isFilled: true, radius: 17, x: 898, y: 124 });
        expect(toDistance(moon)).toBeGreaterThan(196 + 17);
        expect(craters).toHaveLength(5);
    });

    it("leaves few stars behind the planet", () => {
        const stars = sky.stars.flatMap(({ points }) => points);

        expect(stars.filter(point => toDistance(point) < 196).length).toBeLessThan(40);
        expect(stars.length).toBeGreaterThan(2000);
    });

    it("draws the parts for the number of modules it is given", () => {
        expect(createParts(3)).toEqual(createEarthParts(3));
    });
});
