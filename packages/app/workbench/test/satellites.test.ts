import { describe, expect, it } from "vitest";

import { createSatellites, createSatellitesParts } from "../src/drawings/satellites";
import { IBox } from "../src/models/box";
import { ICircle, ILabel, ILine, IPart, IPoint } from "../src/models/drawing";

const counts = [1, 2, 3, 4, 5, 6, 7, 8, 12, 20];
const pastSix = Array.from({ length: 18 }, (_, index) => index + 7);
/** Where the handoff's satellites have the names, for one to six modules: how far across, how far down, and the side. */
const labels = [
    [[751.8, 469.5, 0.5]],
    [[751.8, 469.5, 0.5], [528.2, 102.5, -0.5]],
    [[751.8, 469.5, 0.5], [363, 229, -0.5], [817.7, 156.6, 0.5]],
    [[751.8, 469.5, 0.5], [440.6, 399.6, -0.5], [528.2, 102.5, -0.5], [912.5, 335.9, 0.5]],
    [[751.8, 469.5, 0.5], [440.6, 399.6, -0.5], [528.2, 102.5, -0.5], [817.7, 156.6, 0.5], [912.5, 335.9, 0.5]],
    [[751.8, 469.5, 0.5], [440.6, 399.6, -0.5], [363, 229, -0.5], [528.2, 102.5, -0.5], [817.7, 156.6, 0.5], [912.5, 335.9, 0.5]]
];

/** How far apart two points are. */
function toDistance(first: IPoint, second: IPoint): number {
    return Math.hypot(first.x - second.x, first.y - second.y);
}

/** How far a point is from the middle of the Earth. */
function toReach(point: IPoint): number {
    return toDistance(point, { x: 640, y: 286 });
}

/** The radius of the orbit a point is on, with every orbit as it is past six modules: leaning 38 degrees, and turned 9. */
function toOrbitRadius({ x, y }: IPoint): number {
    const turn = -9 * Math.PI / 180;
    const across = (x - 640) * Math.cos(turn) - (y - 286) * Math.sin(turn);
    const down = (x - 640) * Math.sin(turn) + (y - 286) * Math.cos(turn);
    return Math.hypot(across, down / Math.sin(38 * Math.PI / 180));
}

/** A part's satellites: the boxes each is made of, its two panels then its body. */
function findSatellites({ shapes = [] }: IPart): ReadonlyArray<ReadonlyArray<ILine>> {
    const boxes = shapes.flatMap(shape => "points" in shape && "width" in shape && shape.points.length === 5 ? [shape] : []);
    return Array.from({ length: boxes.length / 3 }, (_, index) => boxes.slice(3 * index, 3 * index + 3));
}

/** The middle of a satellite, which is the middle of its body. */
function toMiddle([, , body]: ReadonlyArray<ILine>): IPoint {
    const [first, , third] = body.points;
    return { x: (first.x + third.x) / 2, y: (first.y + third.y) / 2 };
}

/** The dots on a part's orbits, without the room cleared round them. */
function findDots({ shapes = [] }: IPart): ReadonlyArray<ICircle> {
    return shapes.flatMap(shape => "radius" in shape && !shape.isFilled ? [shape] : []);
}

/** The pieces of a part's orbits: in front of the Earth, then behind it. */
function findOrbits({ lines }: IPart): readonly [ReadonlyArray<ILine>, ReadonlyArray<ILine>] {
    return [lines.filter(({ width }) => width === 1.7), lines.filter(({ width }) => width > 1 && width < 1.7)];
}

/** The box a name is in, if it is as long as "+ notifications". */
function toNameBox({ side, x, y }: ILabel): IBox {
    return { height: 8, width: 48, x: x + 2 * side * 53, y };
}

/** Whether two boxes overlap. */
function isOverlapping(first: IBox, second: IBox): boolean {
    return Math.abs(first.x - second.x) < first.width + second.width && Math.abs(first.y - second.y) < first.height + second.height;
}

describe("createSatellitesParts", () => {
    it("draws a part for each module, and none for no modules", () => {
        expect(createSatellitesParts(0)).toEqual([]);

        for (const count of counts) {
            expect(createSatellitesParts(count)).toHaveLength(count);
        }
    });

    it("draws the same orbits each time", () => {
        for (const count of [3, 12]) {
            expect(createSatellitesParts(count)).toEqual(createSatellitesParts(count));
        }
    });

    it("puts the names where the handoff's satellites have them, up to six modules", () => {
        labels.forEach((expected, index) => createSatellitesParts(index + 1).forEach(({ label }, place) => {
            const [x, y, side] = expected[place];
            expect(Math.abs(label.x - x)).toBeLessThan(0.06);
            expect(Math.abs(label.y - y)).toBeLessThan(0.06);
            expect(label.side).toBe(side);
        }));
    });

    it("shares out the same six orbits, with a satellite on each, among one to six modules", () => {
        const six = createSatellitesParts(6);
        expect(six.map(part => findSatellites(part).length)).toEqual([1, 1, 1, 1, 1, 1]);
        // the number of lines in the handoff's file
        expect(six.map(({ lines }) => lines.length)).toEqual([7, 7, 5, 5, 5, 4]);

        for (const count of [1, 2, 3, 4, 5]) {
            const parts = createSatellitesParts(count);
            expect(parts.flatMap(({ lines }) => lines)).toEqual(six.flatMap(({ lines }) => lines));
            expect(parts.flatMap(({ shapes }) => shapes)).toEqual(six.flatMap(({ shapes }) => shapes));
        }
    });

    it("puts the satellites where the handoff has them: three in front of the Earth, and three behind it, which are fainter", () => {
        const satellites = createSatellitesParts(6).flatMap(findSatellites);

        expect(satellites.map(toMiddle).map(({ x, y }) => [Math.round(x), Math.round(y)])).toEqual([[683, 368], [537, 337], [474, 250], [566, 173], [767, 186], [874, 316]]);
        expect(satellites.map(([{ opacity }]) => opacity)).toEqual([1, 1, 0.6, 0.6, 0.6, 1]);
        // each part of a satellite, the bars on its panels being fainter still
        expect([...new Set(createSatellitesParts(6)[2].shapes?.slice(-7).map(({ opacity }) => opacity))]).toEqual([0.6, 0.42]);
    });

    it("draws a satellite's two panels, its body between them, a bar on each panel and an aerial", () => {
        const [{ shapes = [] }] = createSatellitesParts(6);
        const lines = shapes.flatMap(shape => "points" in shape && "width" in shape ? [shape] : []);

        expect(lines.map(({ isFilled, opacity, points, width }) => [isFilled, opacity, Math.round(10 * toDistance(points[0], points[1])) / 10, width])).toEqual([
            ...[12.1, 12.1, 8.8].map(length => [true, 1, length, 1.3]),
            [undefined, 0.7, 9.9, 1],
            [undefined, 0.7, 9.9, 1],
            [undefined, 1, 4.4, 1.2]
        ]);
    });

    it("has dots behind each satellite, where the handoff has them, smaller and fainter behind the Earth", () => {
        const [first, second] = createSatellitesParts(6).map(findDots);

        expect(first.map(({ x, y }) => [Math.round(x), Math.round(y)])).toEqual([[516, 271], [524, 242], [550, 219], [735, 245]]);
        expect(first.map(({ opacity, width }) => [opacity, width])).toEqual([[1, 2.4], [0.5, 1.68], [0.5, 1.68], [0.5, 1.68]]);
        // the Earth hides one of the first orbit's five, and two of the second's
        expect(second).toHaveLength(3);
    });

    it("clears a little room round each satellite, and round each dot in front of the Earth, and makes a satellite behind it smaller", () => {
        const toRooms = (index: number): ReadonlyArray<number> => (createSatellitesParts(6)[index].shapes ?? []).flatMap(shape => "radius" in shape && shape.isFilled ? [Math.round(100 * shape.radius) / 100] : []);

        expect(toRooms(0)).toEqual([4.1, 9.9]);
        expect(toRooms(3)).toEqual([4.1, 4.1, 4.1, 4.1, 7.92]);
    });

    it("shrinks the satellites past six", () => {
        // how long each one's body is
        const lengths = [6, 12, 24].map(count => findSatellites(createSatellitesParts(count)[0])[0][2].points).map(([from, to]) => toDistance(from, to));

        expect(lengths.map(length => Math.round(10 * length) / 10)).toEqual([8.8, 5.8, 3.8]);
    });

    it("draws an orbit as a line with a fainter one just outside it, and a line to the name, all fainter behind the Earth", () => {
        const [front, behind] = [6, 8].map(index => createSatellitesParts(12)[index].lines);
        const toStyles = (lines: ReadonlyArray<ILine>): ReadonlyArray<unknown> => lines.map(({ opacity, points, width }) => [opacity.toFixed(3), width.toFixed(2), Math.round(toOrbitRadius(points[0]))]);

        expect(toStyles(front)).toEqual([["1.000", "1.70", 186], ["0.320", "1.19", 186], ["0.400", "0.90", 189], ["0.128", "0.90", 189], ["0.800", "1.00", 202]]);
        expect(toStyles(behind).slice(-1)).toEqual([["0.256", "0.90", 222]]);
    });

    it("heads each satellite along its orbit", () => {
        for (const part of createSatellitesParts(12)) {
            const [[left, right]] = findSatellites(part);
            const ends = [left.points[0], left.points[3], right.points[1], right.points[2]].map(toOrbitRadius);
            const [nearest, farthest] = [Math.min(...ends), Math.max(...ends)];

            expect(nearest).toBeLessThan(toOrbitRadius(toMiddle(findSatellites(part)[0])));
            expect(farthest - nearest).toBeLessThan(14);
        }
    });

    it("gives each module past six an orbit of its own, evenly spaced from the lowest to the highest, with its satellite and dots on it", () => {
        for (const count of pastSix) {
            createSatellitesParts(count).forEach((part, index) => {
                const radius = 126 + 110 * index / (count - 1);
                const points = findOrbits(part).flat().flatMap(line => line.points);
                const [satellite, ...others] = findSatellites(part);

                expect(others).toEqual([]);
                expect(points.length).toBeGreaterThan(60);
                expect([...points, toMiddle(satellite), ...findDots(part)].filter(point => Math.abs(toOrbitRadius(point) - radius) > 0.001)).toEqual([]);
            });
        }
    });

    it("draws an orbit behind the Earth fainter, and not where the Earth hides it", () => {
        for (const count of counts) {
            for (const part of createSatellitesParts(count)) {
                const [front, behind] = findOrbits(part);

                expect(front.every(({ opacity }) => opacity === 1)).toBe(true);
                expect(behind.every(({ opacity }) => opacity === 0.32)).toBe(true);
                expect(behind.flatMap(({ points }) => points).filter(point => toReach(point) < 93)).toEqual([]);
            }
        }

        // the two halves of the highest orbit meet
        const [[front], [behind]] = findOrbits(createSatellitesParts(12)[11]);
        expect(toDistance(front.points[front.points.length - 1], behind.points[0])).toBeLessThan(0.001);

        // the lowest orbit is in two pieces behind the Earth, one on each side of it; the highest clears it
        expect(createSatellitesParts(12).map(part => findOrbits(part).map(lines => lines.length)).filter((_, index) => index % 11 === 0)).toEqual([[1, 2], [1, 1]]);
    });

    it("keeps every satellite in sight, and clear of the others", () => {
        for (const count of [6, ...pastSix]) {
            const satellites = createSatellitesParts(count).map(part => {
                const [satellite] = findSatellites(part);
                return { isBehind: satellite[0].opacity < 1, corners: satellite.flatMap(({ points }) => points), middle: toMiddle(satellite) };
            });

            expect(satellites.filter(({ isBehind, corners }) => isBehind && corners.some(point => toReach(point) < 84))).toEqual([]);
            expect(satellites.filter(({ corners }) => corners.some(({ x, y }) => Math.abs(x - 640) < 38 && Math.abs(y - 286) < 21))).toEqual([]);
            satellites.forEach(({ corners, middle }, index) => {
                const radius = Math.max(...corners.map(corner => toDistance(corner, middle)));
                const others = satellites.slice(0, index).flatMap(other => other.corners);
                expect(others.filter(corner => toDistance(corner, middle) < radius * 0.6)).toEqual([]);
            });
        }
    });

    it("spaces the satellites evenly down each side past six, a high orbit and a low one by turns, the lowest of them in front", () => {
        for (const count of pastSix) {
            const places = createSatellitesParts(count).map(part => {
                const middle = toMiddle(findSatellites(part)[0]);
                const radius = toOrbitRadius(middle);
                const turn = 9 * Math.PI / 180;
                // how far down its orbit it is, from -1 at the back to 1 at the front
                return { down: ((middle.y - 286) * Math.cos(turn) - (middle.x - 640) * Math.sin(turn)) / Math.sin(38 * Math.PI / 180) / radius, radius, side: part.label.side };
            });

            for (const side of [-0.5, 0.5]) {
                const beside = places.filter(place => place.side === side).toSorted((a, b) => a.down - b.down);
                beside.slice(1).forEach(({ down, radius }, index) => {
                    expect(down - beside[index].down).toBeCloseTo(1.84 / beside.length);
                    expect(radius < beside[index].radius).toBe(index % 2 === 0);
                });
            }
            expect(places[0].down).toBeGreaterThan(0);
        }
    });

    it("leads from each satellite but the highest straight out to its name", () => {
        for (const count of pastSix) {
            const parts = createSatellitesParts(count);

            parts.forEach((part, index) => {
                const radius = 126 + 110 * index / (count - 1);
                const leads = part.lines.filter(({ width, points }) => points.length <= 7 && (width === 1 || width === 0.9));
                const ends = leads.flatMap(({ points }) => points);
                if (radius + 16 >= 252) {
                    expect(ends).toEqual([]);
                    return;
                }

                const middle = toMiddle(findSatellites(part)[0]);
                const reaches = ends.map(toOrbitRadius);
                expect(Math.min(...reaches)).toBeCloseTo(radius + 16);
                expect(Math.max(...reaches)).toBeCloseTo(252);
                // all on the line from the Earth through the satellite
                expect(ends.filter(({ x, y }) => Math.abs((x - 640) * (middle.y - 286) - (y - 286) * (middle.x - 640)) / toReach(middle) > 0.001)).toEqual([]);
            });
        }
    });

    it("keeps the names clear of each other, of the orbits, of the app's name and of the edge, up to twenty-four modules", () => {
        for (const count of [...counts.filter(few => few <= 6), ...pastSix]) {
            const parts = createSatellitesParts(count);
            const boxes = parts.map(({ label }) => toNameBox(label));
            const points = parts.flatMap(part => findOrbits(part).flat()).flatMap(line => line.points);

            expect(boxes.filter((box, index) => boxes.slice(0, index).some(other => isOverlapping(box, other)))).toEqual([]);
            expect(boxes.filter(box => points.some(({ x, y }) => isOverlapping(box, { height: 0, width: 0, x, y })))).toEqual([]);
            expect(boxes.filter(box => isOverlapping(box, { height: 22, width: 90, x: 640, y: 598 }) || box.y < 20)).toEqual([]);
        }
    });

    it("puts as many names on the left as on the right past six, or one more on the right", () => {
        for (const count of pastSix) {
            const sides = createSatellitesParts(count).map(({ label }) => label.side);

            expect(sides.filter(side => side === 0.5)).toHaveLength(Math.ceil(count / 2));
            expect(sides.filter(side => side === -0.5)).toHaveLength(Math.floor(count / 2));
        }
    });
});

describe("createSatellites", () => {
    const { core, createParts, name, scenery, sky } = createSatellites();
    const coasts = scenery.lines.filter(({ width }) => width === 1.25);
    const areas = scenery.lines.filter(({ isSolid }) => isSolid);

    it("makes Shrub the Earth, whose disc doesn't show but can be pointed at, with the app's name below", () => {
        expect(core.disc).toEqual({ isFilled: true, opacity: 0, radius: 84, width: 0, x: 640, y: 286 });
        expect(core.halo).toEqual([]);
        expect(scenery.circles).toEqual([
            { isFilled: true, opacity: 1, radius: 84, width: 2.2, x: 640, y: 286 },
            { isFilled: false, opacity: 0.5, radius: 88.5, width: 1.1, x: 640, y: 286 },
            { isFilled: false, opacity: 0.24, radius: 93, width: 0.9, x: 640, y: 286 }
        ]);
        expect(name).toEqual({ x: 640, y: 598 });
    });

    it("draws everything on the Earth inside it, with the hatching just inside", () => {
        const hatching = scenery.lines.filter(({ opacity }) => opacity === 0.33);

        expect(scenery.lines.flatMap(({ points }) => points).filter(point => toReach(point) > 84.001)).toEqual([]);
        expect(hatching.length).toBeGreaterThan(60);
        expect(hatching.flatMap(({ points }) => points).filter(point => toReach(point) > 83.001)).toEqual([]);
        expect(hatching.filter(({ points: [from, to] }) => toDistance(from, to) <= 3 || Math.abs((to.y - from.y) / (to.x - from.x) + 0.55) > 0.001)).toEqual([]);
    });

    it("leaves out islands that would be only specks", () => {
        // the handoff's file has 13 pieces of land, whose coasts are 15 lines
        expect([areas.length, coasts.length]).toEqual([13, 15]);
        expect(areas.filter(({ opacity }) => opacity !== 0.1)).toEqual([]);
    });

    it("has room for Shrub's label between the lines of the surface, which are cut and not left out", () => {
        const surface = scenery.lines.filter(({ width }) => width === 0.8 || width === 1.5).filter(({ opacity }) => opacity !== 0.33);

        expect(surface.flatMap(({ points }) => points).filter(({ x, y }) => Math.abs(x - 640) < 37 && Math.abs(y - 286) < 20)).toEqual([]);
        // the number of lines in the handoff's file: the grid, then the clouds
        expect([0.8, 1.5].map(width => surface.filter(line => line.width === width).length)).toEqual([19, 7]);
    });

    it("shades the lower right of the Earth with nine curves, fainter inwards, and shorter down to the eighth", () => {
        const shades = scenery.lines.filter(({ width }) => width === 0.95);
        const spans = shades.map(({ points }) => toDistance(points[0], points[points.length - 1]));

        expect(shades).toHaveLength(9);
        expect(shades.slice(1).filter(({ opacity }, index) => opacity >= shades[index].opacity)).toEqual([]);
        expect(spans.slice(1, 8).filter((span, index) => span >= spans[index])).toEqual([]);
        expect(shades.map(({ points }) => points[12]).filter(({ x, y }) => x < 640 || y < 286)).toEqual([]);
    });

    it("draws the parts for the number of modules it is given, over a sky of stars", () => {
        expect(createParts(3)).toEqual(createSatellitesParts(3));
        expect(sky.stars.length).toBeGreaterThan(0);
    });
});
