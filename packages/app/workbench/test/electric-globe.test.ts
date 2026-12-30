import { describe, expect, it } from "vitest";

import { ICircle, ILine, IPart, IPoint, IStars } from "../src/drawings/drawing";
import { createElectricGlobe, createElectricGlobeParts } from "../src/drawings/electric-globe";

const counts = [1, 2, 3, 4, 5, 6, 7, 8, 12, 20];
const manyCounts = Array.from({ length: 18 }, (_, index) => index + 7);
/** Where the names are up to six modules, as the handoff's electric globe has them, and which side of their point they are on. */
const labels: ReadonlyMap<number, ReadonlyArray<ReadonlyArray<number>>> = new Map([
    [1, [[865.7, 179.4, 0.5]]],
    [2, [[461.8, 112.3, -0.5], [886.6, 326.8, 0.5]]],
    [3, [[395.9, 232.2, -0.5], [775.4, 78.0, 0.5], [886.6, 326.8, 0.5]]],
    [4, [[395.9, 232.2, -0.5], [461.8, 112.3, -0.5], [865.7, 179.4, 0.5], [588.8, 526.6, 0]]],
    [5, [[395.9, 232.2, -0.5], [461.8, 112.3, -0.5], [775.4, 78.0, 0.5], [886.6, 326.8, 0.5], [588.8, 526.6, 0]]],
    [6, [[395.9, 232.2, -0.5], [461.8, 112.3, -0.5], [775.4, 78.0, 0.5], [865.7, 179.4, 0.5], [886.6, 326.8, 0.5], [588.8, 526.6, 0]]]
]);

/** How far apart two points are. */
function toDistance(first: IPoint, second: IPoint): number {
    return Math.hypot(first.x - second.x, first.y - second.y);
}

/** How far a point is from the middle of Shrub, which is the middle of the Earth. */
function toReach(point: IPoint): number {
    return toDistance(point, { x: 640, y: 286 });
}

/** A part's great cities: the discs that clear the room round each one's dot. */
function findHubs({ shapes = [] }: IPart): ReadonlyArray<ICircle> {
    return shapes.flatMap(shape => "radius" in shape && shape.isFilled ? [shape] : []);
}

/** A part's lights, in groups that are drawn alike. */
function findLights({ shapes = [] }: IPart): ReadonlyArray<IStars> {
    return shapes.flatMap(shape => "size" in shape ? [shape] : []);
}

/** A part's lines of one thickness: 0.9 for its power grids, 1.9 for its power lines, and 1 for those that lead to a name. */
function findLines({ lines }: IPart, width: number): ReadonlyArray<ILine> {
    return lines.filter(line => line.width === width);
}

/** The key of a point, to look it up by. */
function toKey({ x, y }: IPoint): string {
    return `${x} ${y}`;
}

describe("createElectricGlobeParts", () => {
    it("draws a part for each module, and none for no modules", () => {
        expect(createElectricGlobeParts(0)).toEqual([]);

        for (const count of counts) {
            expect(createElectricGlobeParts(count)).toHaveLength(count);
        }
    });

    it("draws the same globe each time", () => {
        for (const count of [3, 12]) {
            expect(createElectricGlobeParts(count)).toEqual(createElectricGlobeParts(count));
        }
    });

    it("puts the names where they belong up to six modules", () => {
        labels.forEach((expected, count) => createElectricGlobeParts(count).forEach(({ label }, index) => {
            const [x, y, side] = expected[index];
            expect(Math.abs(label.x - x)).toBeLessThan(0.06);
            expect(Math.abs(label.y - y)).toBeLessThan(0.06);
            expect(label.side).toBe(side);
        }));
    });

    it("shares the same six great cities out among up to six modules", () => {
        const six = createElectricGlobeParts(6).flatMap(findHubs);
        expect(six).toHaveLength(6);

        for (const count of [1, 2, 3, 4, 5]) {
            expect(createElectricGlobeParts(count).flatMap(findHubs)).toEqual(six);
        }
    });

    it("gives each module past six a great city of its own, after the first six, all well apart and clear of Shrub", () => {
        const six = createElectricGlobeParts(6).flatMap(findHubs);

        for (const count of manyCounts) {
            const parts = createElectricGlobeParts(count);
            expect(parts.filter(part => findHubs(part).length !== 1)).toEqual([]);

            const hubs = parts.flatMap(findHubs);
            expect(hubs.slice(0, 6)).toEqual(six);
            expect(hubs.filter((hub, index) => hubs.slice(0, index).some(other => toDistance(hub, other) < 33))).toEqual([]);
            expect(hubs.filter(hub => toReach(hub) < 85 || toReach(hub) > 222)).toEqual([]);
        }
    });

    it("still finds a great city for each of very many modules", () => {
        const hubs = createElectricGlobeParts(80).flatMap(findHubs);

        expect(new Set(hubs.map(toKey)).size).toBe(80);
    });

    it("lights every city once, in the part of the great city nearest to it", () => {
        for (const count of [6, 12]) {
            const parts = createElectricGlobeParts(count);
            const hubs = parts.flatMap(findHubs);

            expect(parts.flatMap(findLights).reduce((total, { points }) => total + points.length, 0)).toBe(5200);
            parts.forEach((part, index) => {
                const lights = findLights(part).flatMap(({ points }) => points);
                expect(lights.filter(light => hubs.some(hub => toDistance(light, hub) < toDistance(light, hubs[index]) - 0.001))).toEqual([]);
                expect(lights.filter(light => toReach(light) > 222 || toReach(light) < 53)).toEqual([]);
            });
        }
    });

    it("joins each great city's own cities into a power grid, with no long links", () => {
        for (const count of [6, 12]) {
            for (const part of createElectricGlobeParts(count)) {
                const cities = new Set([...findHubs(part), ...findLights(part).flatMap(({ points }) => points)].map(toKey));
                const grids = findLines(part, 0.9);
                const joined = new Set(grids.flatMap(({ points }) => points).map(toKey));

                // each city has a link, but for any too far from all the others
                expect(joined.size).toBeGreaterThan(20);
                expect(joined.size).toBeLessThanOrEqual(1260 / count);
                expect([...joined].filter(key => !cities.has(key))).toEqual([]);
                expect(joined.has(toKey(findHubs(part)[0]))).toBe(true);
                expect(grids.filter(({ points }) => points.slice(1).some((point, index) => toDistance(point, points[index]) >= 34))).toEqual([]);
            }
        }
    });

    it("runs a power line from Shrub to each great city, and a line from there towards its name", () => {
        for (const count of [6, 7, 12, 20]) {
            for (const part of createElectricGlobeParts(count)) {
                const [hub] = findHubs(part);
                const [power, ...otherPower] = findLines(part, 1.9);
                const [lead, ...otherLeads] = findLines(part, 1);
                expect([...otherPower, ...otherLeads]).toEqual([]);

                expect(toReach(power.points[0])).toBeGreaterThan(49);
                expect(toReach(power.points[0])).toBeLessThan(62);
                expect(toDistance(power.points[power.points.length - 1], hub)).toBeLessThan(20);
                expect(toDistance(lead.points[0], hub)).toBeCloseTo(15);
                expect(toReach(lead.points[1])).toBeCloseTo(238);
                expect(toDistance(lead.points[1], part.label)).toBeLessThan(13);
            }
        }
    });

    it("spaces the names evenly down each side of the Earth past six modules, in the order of their cities, clear of the app's name", () => {
        for (const count of manyCounts) {
            const parts = createElectricGlobeParts(count);

            for (const side of [-0.5, 0.5]) {
                const beside = parts.filter(({ label }) => label.side === side);
                expect(beside.filter(part => Math.sign(findHubs(part)[0].x - 640) !== Math.sign(side))).toEqual([]);

                const sorted = beside.toSorted((a, b) => a.label.y - b.label.y);
                const gaps = sorted.slice(1).map(({ label }, index) => label.y - sorted[index].label.y);
                expect(Math.min(...gaps)).toBeGreaterThan(20);
                expect(Math.max(...gaps) - Math.min(...gaps)).toBeLessThan(0.001);

                const heights = sorted.map(findHubs).map(([hub]) => (hub.y - 286) / toReach(hub));
                expect(heights).toEqual(heights.toSorted((a, b) => a - b));
            }

            expect(parts.filter(({ label }) => label.side === 0 || label.y > 560 || label.y < 20)).toEqual([]);
        }
    });
});

describe("createElectricGlobe", () => {
    const { core, createParts, name, scenery, sky } = createElectricGlobe();

    it("puts Shrub in the middle as the power station, with marks round it, and the app's name below", () => {
        const marks = scenery.lines.filter(({ width }) => width === 1.3);

        expect(core.disc).toEqual({ isFilled: true, opacity: 1, radius: 44, width: 2, x: 640, y: 286 });
        expect(core.halo.map(({ radius }) => radius)).toEqual([50]);
        expect(marks).toHaveLength(24);
        expect(marks.slice(0, 2).map(({ points }) => points.map(point => Math.round(toReach(point))))).toEqual([[53, 67], [53, 61]]);
        expect(name).toEqual({ x: 640, y: 604 });
    });

    it("draws the Earth, with its land inside it", () => {
        const coasts = scenery.lines.filter(({ width }) => width === 1);
        const land = scenery.lines.filter(({ isSolid }) => isSolid);

        expect(scenery.circles.map(({ isFilled, radius }) => [isFilled, radius])).toEqual([[true, 222], [false, 227], [false, 232]]);
        expect(land).toHaveLength(coasts.length);
        expect(scenery.lines.flatMap(({ points }) => points).filter(point => toReach(point) > 222.001)).toEqual([]);
    });

    it("has land where there is some, and none at sea", () => {
        // whether a point is inside the outline of any land, by how many of its sides are to the right of the point
        const isLand = (x: number, y: number): boolean => scenery.lines.filter(({ isSolid }) => isSolid).some(({ points }) => points.filter((point, index) => {
            const next = points[(index + 1) % points.length];
            return point.y > y !== next.y > y && x < point.x + (next.x - point.x) * (y - point.y) / (next.y - point.y);
        }).length % 2 === 1);

        // the middle of Brazil, the Sahara, Greenland and Canada, then the Atlantic, north and south, and the Pacific
        expect([[590, 370], [760, 240], [642, 100], [560, 150]].map(([x, y]) => isLand(x, y))).toEqual([true, true, true, true]);
        expect([[640, 200], [700, 420], [450, 400]].map(([x, y]) => isLand(x, y))).toEqual([false, false, false]);
    });

    it("draws the parts for the number of modules it is given, over a sky of stars", () => {
        expect(createParts(3)).toEqual(createElectricGlobeParts(3));
        expect(sky.stars.length).toBeGreaterThan(0);
    });
});
