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
            expect(hubs.filter(hub => toReach(hub) < 85 || toReach(hub) > 200)).toEqual([]);
        }
    });

    it("chooses the largest cities past the first six: Kinshasa, Istanbul, then Lima", () => {
        const hubs = createElectricGlobeParts(9).flatMap(findHubs).slice(6);

        expect(hubs.map(({ x, y }) => [Math.round(x), Math.round(y)])).toEqual([[818, 341], [794, 166], [503, 380]]);
    });

    it("draws a great city as a glow, a cross of light, and a dot with room round it", () => {
        const [{ shapes = [] }] = createElectricGlobeParts(6);
        const { x, y } = findHubs(createElectricGlobeParts(6)[0])[0];

        expect(shapes.filter(shape => !("size" in shape))).toEqual([
            ...[[26, 0.07], [17, 0.11], [10, 0.2]].map(([reach, opacity]) => ({ isFilled: false, opacity, radius: reach / 2, width: reach, x, y })),
            { opacity: 1, points: [{ x: x - 19, y }, { x: x + 19, y }], width: 1.2 },
            { opacity: 1, points: [{ x, y: y - 19 }, { x, y: y + 19 }], width: 1.2 },
            { isFilled: true, opacity: 1, radius: 10.7, width: 0, x, y },
            { isFilled: false, opacity: 1, radius: 2.6, width: 5.2, x, y }
        ]);
    });

    it("lights a larger city more strongly", () => {
        const lights = createElectricGlobeParts(1).flatMap(findLights);

        expect([...new Set(lights.map(({ opacity, size }) => `${size} ${opacity}`))]).toEqual(["3.4 1", "2.5 0.95", "1.8 0.85", "1.3 0.65", "1 0.42"]);
    });

    it("still finds a great city for each of very many modules", () => {
        const hubs = createElectricGlobeParts(80).flatMap(findHubs);

        expect(hubs).toHaveLength(80);
        expect(hubs.filter((hub, index) => hubs.slice(0, index).some(other => toDistance(hub, other) < 16))).toEqual([]);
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

    it("makes each grid of the shortest links there are, with a few more between neighbours, and leaves no group of cities out", () => {
        for (const part of createElectricGlobeParts(6)) {
            const grids = findLines(part, 0.9);
            // every link once, however many times the line goes along it
            const links = new Map(grids.flatMap(({ points }) => points.slice(1).map((point, index) => {
                const ends = [points[index], point].toSorted((a, b) => a.x - b.x || a.y - b.y);
                return [ends.map(toKey).join(" "), toDistance(ends[0], ends[1])] as const;
            })));
            const cities = new Map(grids.flatMap(({ points }) => points).map(point => [toKey(point), point]));
            const nearest = [...cities.values()].map(city => Math.min(...[...cities.values()].filter(other => other !== city).map(other => toDistance(city, other))));
            const lengths = [...links.values()];

            expect(grids.every(({ opacity }) => opacity === 0.5)).toBe(true);
            // a tree has a link fewer than it has cities, and each grid is one
            expect(links.size).toBeGreaterThan(cities.size - grids.length);
            expect(links.size).toBeLessThan(cities.size * 1.7);
            // straight to the great city, the links would be many times as long as the way to the nearest neighbour
            expect(lengths.reduce((sum, length) => sum + length, 0) / lengths.length).toBeLessThan(2 * nearest.reduce((sum, length) => sum + length, 0) / nearest.length);
        }

        // New York's has a second group, too far from the rest to be joined
        expect(createElectricGlobeParts(6).map(part => findLines(part, 0.9).length)).toEqual([1, 2, 1, 1, 1, 1]);
    });

    it("holds the power lines up to the great cities above Shrub, and lets those below it hang", () => {
        const middles = createElectricGlobeParts(6).map(part => {
            const [hub] = findHubs(part);
            // how far over the straight line it is, where it is furthest from it
            const offsets = findLines(part, 1.9)[0].points.map(({ x, y }) => 286 + (hub.y - 286) * (x - 640) / (hub.x - 640) - y);
            return offsets.reduce((furthest, offset) => Math.abs(offset) > Math.abs(furthest) ? offset : furthest);
        });

        expect(middles.map(Math.sign)).toEqual([1, 1, 1, 1, -1, -1]);
        expect(Math.min(...middles.map(Math.abs))).toBeGreaterThan(3);
    });

    it("keeps the lines to the names clear of each other and of other great cities, up to fifteen modules", () => {
        for (const count of [6, ...manyCounts.filter(many => many <= 15)]) {
            const parts = createElectricGlobeParts(count);
            const leads = parts.map(part => findLines(part, 1)[0].points);
            const hubs = parts.flatMap(findHubs);
            // points along each line, closer together than a city is wide
            const steps = leads.map(([from, to]) => Array.from({ length: 101 }, (_, step) => ({ x: from.x + (to.x - from.x) * step / 100, y: from.y + (to.y - from.y) * step / 100 })));

            steps.forEach((points, index) => {
                expect(points.filter(point => hubs.some((hub, other) => other !== index && toDistance(point, hub) < 12.9))).toEqual([]);
            });
            // two lines that cross swap sides between one end and the other
            const toTurn = ([from, to]: ReadonlyArray<IPoint>, point: IPoint): number => (to.x - from.x) * (point.y - from.y) - (to.y - from.y) * (point.x - from.x);
            const isApart = (first: ReadonlyArray<IPoint>, second: ReadonlyArray<IPoint>): boolean => toTurn(first, second[0]) * toTurn(first, second[1]) > 0;
            expect(leads.flatMap((lead, index) => leads.slice(0, index).filter(other => !isApart(lead, other) && !isApart(other, lead)))).toEqual([]);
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

    it("spaces the names evenly down each side of the Earth past six modules, clear of the app's name", () => {
        for (const count of manyCounts) {
            const parts = createElectricGlobeParts(count);

            for (const side of [-0.5, 0.5]) {
                const beside = parts.filter(({ label }) => label.side === side);
                expect(beside.filter(part => Math.sign(findHubs(part)[0].x - 640) !== Math.sign(side))).toEqual([]);

                const sorted = beside.toSorted((a, b) => a.label.y - b.label.y);
                const gaps = sorted.slice(1).map(({ label }, index) => label.y - sorted[index].label.y);
                expect(Math.min(...gaps)).toBeGreaterThan(20);
                expect(Math.max(...gaps) - Math.min(...gaps)).toBeLessThan(0.001);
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

    it("draws the lines of latitude and longitude on the side facing us", () => {
        const lines = scenery.lines.filter(({ width }) => width === 0.8);

        expect(lines).toHaveLength(34);
    });

    it("closes land that goes over the edge of the Earth along the edge", () => {
        // Africa's outline goes along the edge, on the right, with no gap in it wider than one step
        const edge = scenery.lines.filter(({ isSolid }) => isSolid).flatMap(({ points }) => points).filter(point => toReach(point) > 221.99 && point.x > 640);
        const heights = edge.map(({ y }) => y).toSorted((a, b) => a - b);

        expect(heights.filter(height => height > 100 && height < 400).length).toBeGreaterThan(8);
        // a piece starts where its land comes over the edge, so it is never cut in two inland
        const starts = scenery.lines.filter(({ isSolid, points }) => isSolid && points.some(point => toReach(point) > 221.99)).map(({ points }) => toReach(points[0]));
        expect(starts.length).toBeGreaterThan(1);
        expect(Math.min(...starts)).toBeGreaterThan(210);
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
