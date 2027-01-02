import { describe, expect, it } from "vitest";

import { isInside } from "../src/drawings/area";
import { createTrains, createTrainsParts } from "../src/drawings/trains";
import { ICircle, IPart, IPoint } from "../src/models/drawing";

const counts = [1, 2, 3, 4, 5, 6, 7, 8, 12, 20];
/** Every number of modules from seven to twenty-four. */
const manyCounts = Array.from({ length: 18 }, (_, index) => index + 7);
/** The middle of the Earth, which is under the drawing, and its radius. */
const earth: IPoint = { x: 640, y: 840 };
const earthRadius = 486;
/** Where the names are up to six modules, as the handoff's drawing has them, but that each is 2 nearer its train. */
const labels: ReadonlyMap<number, ReadonlyArray<ReadonlyArray<number>>> = new Map([
    [1, [[372, 333, -0.5]]],
    [2, [[372, 333, -0.5], [866, 191, 0.5]]],
    [3, [[372, 333, -0.5], [888, 282, 0.5], [388, 158, -0.5]]],
    [4, [[910, 378, 0.5], [372, 333, -0.5], [866, 191, 0.5], [388, 158, -0.5]]],
    [5, [[910, 378, 0.5], [372, 333, -0.5], [354, 255, -0.5], [866, 191, 0.5], [388, 158, -0.5]]],
    [6, [[910, 378, 0.5], [372, 333, -0.5], [888, 282, 0.5], [354, 255, -0.5], [866, 191, 0.5], [388, 158, -0.5]]]
]);

/** How far a point is from the middle of the Earth. */
function toHeight({ x, y }: IPoint): number {
    return Math.hypot(x - earth.x, y - earth.y);
}

/** A part's satellites, from the last to the leader, without the room round each leader. */
function findSatellites({ shapes = [] }: IPart): ReadonlyArray<ICircle> {
    return shapes.flatMap(shape => "radius" in shape && !shape.isFilled ? [shape] : []);
}

/** The leader of a part's only train, which is its last satellite. */
function findLeader(part: IPart): ICircle {
    return findSatellites(part).slice(-1)[0];
}

/** The radius of each train's path, the nearest to the Earth first. */
function toLanes(count: number): ReadonlyArray<number> {
    return createTrainsParts(count).map(({ lines }) => toHeight(lines[0].points[0]));
}

describe("createTrainsParts", () => {
    it("draws a part for each module, and none for no modules", () => {
        expect(createTrainsParts(0)).toEqual([]);

        for (const count of counts) {
            const parts = createTrainsParts(count);

            expect(parts).toHaveLength(count);
            expect(parts.filter(part => part.lines.length === 0 || findSatellites(part).length === 0)).toEqual([]);
        }
    });

    it("draws the same trains each time", () => {
        for (const count of counts) {
            expect(createTrainsParts(count)).toEqual(createTrainsParts(count));
        }
    });

    it("puts the names where the handoff's drawing has them up to six modules", () => {
        labels.forEach((expected, count) => {
            expect(createTrainsParts(count).map(({ label: { side, x, y } }) => [Math.round(x), Math.round(y), side])).toEqual(expected);
        });
    });

    it("shares the handoff's six trains out among one to six modules", () => {
        const six = createTrainsParts(6);

        expect(six.map(part => findSatellites(part).length)).toEqual([23, 26, 20, 25, 19, 22]);
        for (const count of [1, 2, 3, 4, 5]) {
            const parts = createTrainsParts(count);

            expect(parts.flatMap(({ lines }) => lines)).toEqual(six.flatMap(({ lines }) => lines));
            expect(parts.flatMap(({ shapes }) => shapes)).toEqual(six.flatMap(({ shapes }) => shapes));
        }
    });

    it("runs each train along a path that follows the curve of the Earth, with its traces beside it", () => {
        for (const { lines } of [6, 7, 12].flatMap(createTrainsParts)) {
            const [path, train, ...traces] = lines;
            const radius = toHeight(path.points[0]);

            expect(traces).toHaveLength(3);
            expect([path, train].flatMap(({ points }) => points).filter(point => Math.abs(toHeight(point) - radius) > 0.001)).toEqual([]);
            expect(path.points[path.points.length - 1]).toEqual(train.points[0]);
            expect(traces.every(({ points }) => points.every(point => Math.abs(toHeight(point) - toHeight(points[0])) < 0.001))).toBe(true);
            expect(traces.map(({ points }) => Math.sign(toHeight(points[0]) - radius))).toEqual([1, 1, -1]);
        }
    });

    it("spaces the satellites evenly along their train, growing to the leader at the end of it", () => {
        for (const part of [6, 7, 12, 24].flatMap(createTrainsParts)) {
            const satellites = findSatellites(part);
            const { points } = part.lines[1];
            const gaps = satellites.slice(1).map(({ x, y }, index) => Math.hypot(x - satellites[index].x, y - satellites[index].y));
            const sizes = satellites.map(({ width }) => width);

            expect(Math.max(...gaps) - Math.min(...gaps)).toBeLessThan(0.01);
            expect(Math.min(...gaps)).toBeGreaterThan(14.9);
            expect(sizes).toEqual([...sizes].sort((a, b) => a - b));
            expect(satellites[0]).toMatchObject({ width: 1.4, ...points[0] });
            expect(findLeader(part)).toMatchObject({ opacity: 1, width: 4.8, ...points[points.length - 1] });
        }
    });

    it("sends the trains to the right and to the left by turns, each with its name just past its leader", () => {
        for (const count of [6, ...manyCounts]) {
            createTrainsParts(count).forEach((part, index) => {
                const { label: { side, x, y } } = part;
                const leader = findLeader(part);

                expect(side).toBe(index % 2 === 0 ? 0.5 : -0.5);
                expect(Math.sign(leader.x - findSatellites(part)[0].x)).toBe(Math.sign(side));
                expect([x - leader.x, y - leader.y].map(Math.round)).toEqual([40 * side, 3]);
            });
        }
    });

    it("adds a seventh train over the six, then closes them up evenly to fit under it", () => {
        const seven = toLanes(7);

        expect(seven.slice(0, 6)).toEqual(toLanes(6));
        for (const count of manyCounts) {
            const lanes = toLanes(count);
            const gaps = lanes.slice(1).map((lane, index) => lane - lanes[index]);

            expect(Math.max(...gaps) - Math.min(...gaps)).toBeLessThan(0.001);
            expect(lanes[0]).toBeCloseTo(seven[0]);
            expect(lanes[count - 1]).toBeCloseTo(seven[6]);
        }
    });

    it("keeps the names apart, and clear of the Earth, up to twenty-four modules", () => {
        for (const count of [...counts, ...manyCounts]) {
            const names = createTrainsParts(count).map(({ label }) => label);

            expect(names.filter((name, index) => names.slice(0, index).some(({ side, y }) => side === name.side && Math.abs(y - name.y) < 16))).toEqual([]);
            expect(names.filter(name => toHeight(name) < earthRadius + 20 || name.y < 20)).toEqual([]);
        }
    });
});

describe("createTrains", () => {
    const { core, createParts, name, scenery, sky } = createTrains();
    const edge = scenery.lines.filter(({ width }) => width === 2.2);
    const lands = scenery.lines.filter(({ isSolid }) => isSolid).map(({ points }) => points);
    const coasts = scenery.lines.filter(({ width }) => width === 1.4);
    const clouds = scenery.lines.filter(({ width }) => width === 1.3);
    const towns = scenery.stars.flatMap(({ points }) => points);

    it("puts Shrub's label on the Earth, whose edge curves over it, with the app's name below", () => {
        expect(core).toEqual({ disc: { isFilled: true, opacity: 1, radius: 46, width: 0, x: 640, y: 430 }, halo: [] });
        expect(name).toEqual({ x: 640, y: 600 });
        expect(edge).toHaveLength(1);
        expect(edge[0].points.filter(point => Math.abs(toHeight(point) - earthRadius) > 0.001)).toEqual([]);
        expect(Math.min(...edge[0].points.map(({ y }) => y))).toBeCloseTo(354);
        expect([edge[0].points[0].x, edge[0].points[80].x].map(Math.round)).toEqual([334, 946]);
    });

    it("keeps the Earth's lines on what shows of it, under the trains", () => {
        const air = scenery.lines.filter(({ width }) => width === 1);
        const ground = scenery.lines.filter(line => !air.includes(line)).flatMap(({ points }) => points);

        expect(air.map(({ points }) => toHeight(points[0])).map(Math.round)).toEqual([491, 495, 500, 504]);
        expect(ground.filter(point => toHeight(point) > earthRadius + 0.001 || point.y > 542.001 || point.x < 321 || point.x > 959)).toEqual([]);
    });

    it("has America on the left and Europe and Africa on the right, with coasts, and the sea between", () => {
        // Quebec, Spain and Algeria, then the middle of the Atlantic
        expect([{ x: 480, y: 410 }, { x: 850, y: 465 }, { x: 880, y: 510 }].filter(point => !lands.some(land => isInside(point, land)))).toEqual([]);
        expect(lands.some(land => isInside(core.disc, land))).toBe(false);
        expect(coasts.length).toBeGreaterThanOrEqual(lands.length);
    });

    it("shades the land, and puts the towns on it, apart from each other and joined by short roads", () => {
        const shading = scenery.lines.filter(({ opacity }) => opacity === 0.24);
        const roads = scenery.lines.filter(({ opacity }) => opacity === 0.34);

        expect(shading.length).toBeGreaterThan(50);
        expect(shading.map(({ points: [from, to] }) => ({ x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 })).filter(point => !lands.some(land => isInside(point, land)))).toEqual([]);
        expect(towns).toHaveLength(150);
        expect(towns.filter(town => !lands.some(land => isInside(town, land)))).toEqual([]);
        expect(towns.filter((town, index) => towns.slice(0, index).some(({ x, y }) => Math.hypot(x - town.x, y - town.y) <= 6))).toEqual([]);
        expect(roads.length).toBeGreaterThan(100);
        expect(roads.filter(({ points: [from, to] }) => Math.hypot(from.x - to.x, from.y - to.y) >= 26)).toEqual([]);
    });

    it("keeps the clouds over the sea", () => {
        expect(clouds.length).toBeGreaterThanOrEqual(6);
        expect(clouds.flatMap(({ points }) => points).filter(point => lands.some(land => isInside(point, land)))).toEqual([]);
    });

    it("has stars in the sky, and none where the Earth is", () => {
        const stars = sky.stars.flatMap(({ points }) => points);

        expect(stars.length).toBeGreaterThan(1000);
        expect(stars.filter(star => toHeight(star) < earthRadius && Math.abs(star.x - earth.x) < 300 && star.y < 490)).toEqual([]);
        // there are some just under it
        expect(stars.some(({ x, y }) => Math.abs(x - earth.x) < 300 && y > 545 && y < 640)).toBe(true);
    });

    it("draws the parts for the number of modules it is given", () => {
        expect(createParts(3)).toEqual(createTrainsParts(3));
    });
});
