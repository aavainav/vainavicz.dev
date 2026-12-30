import { describe, expect, it } from "vitest";

import { ICircle, IPart, IPoint } from "../src/drawings/drawing";
import { createSolarSystem, createSolarSystemParts } from "../src/drawings/solar-system";

/** Defines a box that something is drawn in. */
interface IBox extends IPoint {
    /** Half its height. */
    readonly height: number;
    /** Half its width. */
    readonly width: number;
}

const counts = [1, 2, 3, 4, 5, 6, 7, 8, 12, 20];
const manyCounts = Array.from({ length: 18 }, (_, index) => index + 7);
/** Where the handoff's solar system has the names, for the numbers of modules whose orbits are the handoff's too. */
const labels: ReadonlyMap<number, ReadonlyArray<ReadonlyArray<number>>> = new Map([
    [2, [[611.5, 446.4], [832.5, 122.3]]],
    [3, [[615.8, 425.7], [736.4, 115.7], [808, 492.6]]],
    [4, [[618.7, 409], [734.5, 139.8], [812.9, 397.6], [463.8, 90.8]]],
    [6, [[628.9, 400.1], [708.3, 154.6], [748.8, 420.4], [482.5, 136.7], [853.9, 331.5], [513.9, 531.8]]]
]);

/** The circle that clears the orbits behind a part's world, the first of its shapes: five more than the world reaches. */
function findGap({ shapes = [] }: IPart): ICircle {
    return shapes.find(shape => "radius" in shape)!;
}

/** How far a point is from the middle of Shrub. */
function toDistance({ x, y }: IPoint): number {
    return Math.hypot(x - 640, y - 286);
}

/** The radius of each part's orbit. */
function toOrbits(parts: ReadonlyArray<IPart>): ReadonlyArray<number> {
    return parts.map(({ lines }) => toDistance(lines[0].points[0]));
}

/** The box a part's world is in, and the one a name of fifteen letters or so would be. */
function toBoxes(part: IPart): ReadonlyArray<IBox> {
    const { radius, x, y } = findGap(part);
    return [{ height: radius - 5, width: radius - 5, x, y }, { height: 8, width: 55, x: part.label.x, y: part.label.y }];
}

/** Whether two boxes overlap. */
function isOverlapping(first: IBox, second: IBox): boolean {
    return Math.abs(first.x - second.x) < first.width + second.width && Math.abs(first.y - second.y) < first.height + second.height;
}

describe("createSolarSystemParts", () => {
    it("draws an orbit and a world for each module, and none for no modules", () => {
        expect(createSolarSystemParts(0)).toEqual([]);

        for (const count of counts) {
            const parts = createSolarSystemParts(count);

            expect(parts).toHaveLength(count);
            expect(parts.filter(({ lines, shapes }) => lines.length !== 1 || !shapes?.length)).toEqual([]);
        }
    });

    it("draws the same solar system each time", () => {
        for (const count of counts) {
            expect(createSolarSystemParts(count)).toEqual(createSolarSystemParts(count));
        }
    });

    it("puts the names where the handoff's solar system has them", () => {
        labels.forEach((expected, count) => createSolarSystemParts(count).forEach(({ label }, index) => {
            const [x, y] = expected[index];
            expect(Math.abs(label.x - x)).toBeLessThan(0.06);
            expect(Math.abs(label.y - y)).toBeLessThan(0.06);
            expect(label.side).toBe(0);
        }));
    });

    it("draws each orbit as a circle round Shrub, which starts and ends at its world", () => {
        for (const part of counts.flatMap(createSolarSystemParts)) {
            const { points } = part.lines[0];
            const world = findGap(part);

            expect(points.filter(point => Math.abs(toDistance(point) - toDistance(world)) > 0.001)).toEqual([]);
            expect([points[0], points[points.length - 1]].filter(({ x, y }) => Math.hypot(x - world.x, y - world.y) > 0.001)).toEqual([]);
        }
    });

    it("puts each orbit further out than the one before, clear of Shrub and of the belt of rock", () => {
        for (const count of [...counts, ...manyCounts]) {
            const orbits = toOrbits(createSolarSystemParts(count));

            expect(orbits.slice(1).filter((orbit, index) => orbit <= orbits[index])).toEqual([]);
            expect(orbits.filter(orbit => orbit < 79 || orbit > 239 || Math.abs(orbit - 168) < 15)).toEqual([]);
        }
    });

    it("spaces the orbits evenly on each side of the belt past six modules, half of them inside it", () => {
        for (const count of manyCounts) {
            const orbits = toOrbits(createSolarSystemParts(count));
            const inside = orbits.filter(orbit => orbit < 168);
            expect(inside).toHaveLength(Math.ceil(count / 2));

            for (const side of [inside, orbits.slice(inside.length)]) {
                const gaps = side.slice(1).map((orbit, index) => orbit - side[index]);
                expect(Math.max(...gaps) - Math.min(...gaps)).toBeLessThan(0.001);
            }
        }
    });

    it("uses the six kinds of world in turn, smaller past six modules", () => {
        const six = createSolarSystemParts(6);
        const twelve = createSolarSystemParts(12);

        expect(new Set(six.map(({ shapes }) => shapes?.length)).size).toBeGreaterThan(3);
        expect(twelve.map(({ shapes }) => shapes?.length)).toEqual([...six, ...six].map(({ shapes }) => shapes?.length));
        expect(twelve.filter((part, index) => findGap(part).radius >= findGap(six[index % 6]).radius)).toEqual([]);
    });

    it("lights each world on the side that faces Shrub", () => {
        for (const part of counts.flatMap(createSolarSystemParts)) {
            const lights = (part.shapes ?? []).flatMap(shape => "points" in shape && shape.isSolid ? [shape] : []);
            expect(lights).toHaveLength(1);

            const { points } = lights[0];
            const middle: IPoint = { x: points.reduce((sum, { x }) => sum + x, 0) / points.length, y: points.reduce((sum, { y }) => sum + y, 0) / points.length };
            const world = findGap(part);
            const offset = Math.hypot(middle.x - world.x, middle.y - world.y);
            // straight towards Shrub, so all of the way it is off the world's middle is off the distance to Shrub
            expect(offset).toBeGreaterThan(1);
            expect(Math.abs(toDistance(world) - toDistance(middle) - offset)).toBeLessThan(0.01);
        }
    });

    it("keeps every world and name clear of the others, of Shrub and of the app's name, up to twenty-four modules", () => {
        const words: ReadonlyArray<IBox> = [{ height: 42, width: 42, x: 640, y: 286 }, { height: 20, width: 60, x: 640, y: 590 }];

        for (const count of [...counts, ...manyCounts]) {
            const boxes = [...words, ...createSolarSystemParts(count).flatMap(toBoxes)];

            expect(boxes.filter((box, index) => boxes.slice(0, index).some(other => isOverlapping(box, other)))).toEqual([]);
            expect(boxes.filter(({ height, y }) => y - height < 10)).toEqual([]);
        }
    });
});

describe("createSolarSystem", () => {
    const { core, createParts, name, scenery, sky } = createSolarSystem();

    it("puts Shrub in the middle as the sun, with its rays round it, and the app's name below", () => {
        const rays = scenery.lines.filter(({ width }) => width === 2);

        expect(core).toEqual({ disc: { isFilled: true, opacity: 1, radius: 42, width: 2.4, x: 640, y: 286 }, halo: [] });
        expect(rays).toHaveLength(36);
        expect(rays.slice(0, 2).map(({ points }) => points.map(point => Math.round(toDistance(point))))).toEqual([[46, 53], [46, 58]]);
        expect(name).toEqual({ x: 640, y: 590 });
    });

    it("has a belt of rocks and dust, all the way round, with no dust inside a rock", () => {
        const rocks = scenery.lines.filter(({ width }) => width === 1.2);
        const dust = scenery.stars.flatMap(({ points }) => points);
        const middles = rocks.map(({ points }) => ({ x: (points[0].x + points[3].x) / 2, y: (points[0].y + points[3].y) / 2 }));

        expect(rocks).toHaveLength(26);
        expect(dust.length).toBeGreaterThan(300);
        expect([...middles, ...dust].filter(point => Math.abs(toDistance(point) - 168) > 20)).toEqual([]);
        expect(new Set(dust.map(({ x, y }) => Math.floor(Math.atan2(y - 286, x - 640) * 6 / Math.PI))).size).toBe(12);
        expect(dust.filter(({ x, y }) => middles.some(middle => Math.hypot(middle.x - x, middle.y - y) < 4))).toEqual([]);
    });

    it("draws the parts for the number of modules it is given, over a sky of stars", () => {
        expect(createParts(3)).toEqual(createSolarSystemParts(3));
        expect(sky.stars.length).toBeGreaterThan(0);
    });
});
