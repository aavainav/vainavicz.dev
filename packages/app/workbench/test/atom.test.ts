import { describe, expect, it } from "vitest";

import { createAtom, createAtomParts } from "../src/drawings/atom";
import { ICircle, ILabel, IPart, IPoint } from "../src/drawings/drawing";

/** Defines where a point is, measured from the middle of the atom towards an electron. */
interface IReach {
    /** How far along that line it is. */
    readonly along: number;
    /** How far to the side of it; less than 0 is behind the electron, which goes round clockwise. */
    readonly aside: number;
}

const counts = [1, 2, 3, 4, 5, 6, 7, 12, 20];
/** Where the handoff's atom has the names, for one to six modules: how far across, how far down, and the side. */
const labels = [
    [[891, 284, 0.46]],
    [[891, 284, 0.46], [640, 29, 0]],
    [[891, 284, 0.46], [514.5, 63.2, -0.23], [514.5, 504.8, -0.23]],
    [[891, 284, 0.46], [422.6, 156.5, -0.4], [640, 539, 0], [765.5, 63.2, 0.23]],
    [[857.4, 411.5, 0.4], [514.5, 63.2, -0.23], [514.5, 504.8, -0.23], [857.4, 156.5, 0.4], [389, 284, -0.46]],
    [[891, 284, 0.46], [422.6, 156.5, -0.4], [765.5, 504.8, 0.23], [640, 29, 0], [514.5, 504.8, -0.23], [857.4, 156.5, 0.4]]
];

/** A part's shapes, which are all circles in an atom. */
function toCircles({ shapes = [] }: IPart): ReadonlyArray<ICircle> {
    return shapes.filter(shape => "radius" in shape);
}

/** The circle that clears the orbits around a part's electron. */
function findElectron(part: IPart): ICircle {
    return toCircles(part).find(({ isFilled }) => isFilled)!;
}

/** The angle of a point round the middle of the atom, in degrees from 0 up to 360. */
function toAngle({ x, y }: IPoint): number {
    return (Math.atan2(y - 284, x - 640) * 180 / Math.PI + 360) % 360;
}

/** How far a point is along the line from the middle of the atom towards an electron, and how far to the side of it. */
function toReach({ x, y }: IPoint, electron: IPoint): IReach {
    const angle = toAngle(electron) * Math.PI / 180;
    return {
        along: (x - 640) * Math.cos(angle) + (y - 284) * Math.sin(angle),
        aside: (y - 284) * Math.cos(angle) - (x - 640) * Math.sin(angle)
    };
}

/** The angles between each electron and the next one round the atom, in degrees. */
function toGaps(parts: ReadonlyArray<IPart>): ReadonlyArray<number> {
    const angles = parts.map(findElectron).map(toAngle).sort((a, b) => a - b);
    return angles.map((angle, index) => (angles[index + 1] ?? angles[0] + 360) - angle);
}

/** Whether two names of fifteen letters or so would touch, each wholly to its side, as they are drawn. */
function isTouching(first: ILabel, second: ILabel): boolean {
    const [from, to] = [first, second].map(({ side, x }) => x + (Math.sign(side) - 1) * 55);
    return Math.abs(from - to) < 110 && Math.abs(first.y - second.y) < 16;
}

describe("createAtomParts", () => {
    it("draws an orbit and an electron for each module, and none for no modules", () => {
        expect(createAtomParts(0)).toEqual([]);

        for (const count of counts) {
            const parts = createAtomParts(count);

            expect(parts).toHaveLength(count);
            // the orbit and its fine second line; five dots of the trail, then the electron's gap, ring and middle
            expect(parts.filter(part => part.lines.length !== 2 || toCircles(part).length !== 8)).toEqual([]);
        }
    });

    it("draws the same atom each time", () => {
        for (const count of counts) {
            expect(createAtomParts(count)).toEqual(createAtomParts(count));
        }
    });

    it("puts the names where the handoff's atom has them, up to six modules", () => {
        labels.forEach((expected, index) => {
            const parts = createAtomParts(index + 1);

            parts.forEach(({ label }, part) => {
                const [x, y, side] = expected[part];
                expect(Math.abs(label.x - x)).toBeLessThan(0.06);
                expect(Math.abs(label.y - y)).toBeLessThan(0.06);
                expect(Math.abs(label.side - side)).toBeLessThan(0.006);
            });
        });
    });

    it("starts and ends every orbit at its electron", () => {
        for (const part of counts.flatMap(createAtomParts)) {
            const { x, y } = findElectron(part);
            const { points } = part.lines[0];

            for (const point of [points[0], points[points.length - 1]]) {
                expect(Math.hypot(point.x - x, point.y - y)).toBeLessThan(0.001);
            }
        }
    });

    it("draws each orbit as a smooth oval, longest towards its electron, with a smaller one inside it", () => {
        for (const part of counts.flatMap(createAtomParts)) {
            const electron = findElectron(part);

            [[228, 68], [219, 61]].forEach(([long, short], line) => {
                const { points } = part.lines[line];
                const reaches = points.map(point => toReach(point, electron));

                expect(reaches.filter(({ along, aside }) => Math.abs((along / long) ** 2 + (aside / short) ** 2 - 1) > 0.001)).toEqual([]);
                expect(points.slice(1).filter(({ x, y }, index) => Math.hypot(x - points[index].x, y - points[index].y) > 9)).toEqual([]);
            });
        }
    });

    it("trails each electron with dots on its orbit, smaller and further behind it", () => {
        for (const part of counts.flatMap(createAtomParts)) {
            const electron = findElectron(part);
            const dots = toCircles(part).slice(0, 5);
            const reaches = dots.map(dot => toReach(dot, electron));

            expect(reaches.filter(({ along, aside }) => Math.abs((along / 228) ** 2 + (aside / 68) ** 2 - 1) > 0.001)).toEqual([]);
            // behind is the same side of every electron, as they all go round the same way
            expect(reaches.filter(({ aside }, index) => aside >= (reaches[index - 1]?.aside ?? 0))).toEqual([]);
            expect(dots.slice(1).filter(({ radius }, index) => radius >= dots[index].radius)).toEqual([]);
        }
    });

    it("puts each name just outside its electron", () => {
        for (const part of counts.flatMap(createAtomParts)) {
            const { along, aside } = toReach(part.label, findElectron(part));

            expect(along).toBeGreaterThan(250);
            expect(along).toBeLessThan(256);
            expect(Math.abs(aside)).toBeLessThan(3);
        }
    });

    it("turns each orbit as far from the next past six modules", () => {
        for (const count of [7, 12, 20]) {
            const tilts = createAtomParts(count).map(findElectron).map(electron => toAngle(electron) % 180);

            // an angle of 0 can come out as just under 180
            tilts.forEach((tilt, index) => expect(Math.abs((tilt - 180 * index / count + 90) % 180 - 90)).toBeLessThan(0.001));
        }
    });

    it("spreads the electrons all the way round", () => {
        for (const count of [7, 12, 20]) {
            const gaps = toGaps(createAtomParts(count));

            // an even spread, but for an even number of orbits, whose ends face each other: one gap is wider then and one narrower
            expect(Math.max(...gaps)).toBeLessThanOrEqual((count % 2 === 0 ? 1.5 : 1) * 360 / count + 0.001);
            expect(Math.min(...gaps)).toBeGreaterThanOrEqual((count % 2 === 0 ? 0.5 : 1) * 360 / count - 0.001);
        }
    });

    it("keeps every electron clear of the others, and everything inside the drawing", () => {
        for (const count of counts) {
            const parts = createAtomParts(count);
            const electrons = parts.map(findElectron);
            const points = parts.flatMap(part => [...toCircles(part), part.label, ...part.lines.flatMap(line => line.points)]);

            expect(electrons.filter((electron, index) => electrons.slice(0, index).some(({ x, y }) => Math.hypot(x - electron.x, y - electron.y) < 30))).toEqual([]);
            expect(points.filter(({ x, y }) => x < 380 || x > 900 || y < 16 || y > 560)).toEqual([]);
        }
    });

    it("leaves room for every name", () => {
        for (const count of counts) {
            const placed = createAtomParts(count).map(({ label }) => label);

            expect(placed.filter((label, index) => placed.slice(0, index).some(other => isTouching(label, other)))).toEqual([]);
        }
    });
});

describe("createAtom", () => {
    const { core, createParts, name, scenery, sky } = createAtom();

    it("puts Shrub in the middle of the atom, in a ring of beads, and the app's name below it", () => {
        const [gap, ...beads] = core.halo;

        expect(core.disc).toMatchObject({ isFilled: true, radius: 44, x: 640, y: 284 });
        expect(gap).toMatchObject({ isFilled: true, radius: 60, width: 0, x: 640, y: 284 });
        expect(beads).toHaveLength(18);
        expect(beads.filter(({ x, y }) => Math.abs(Math.hypot(x - 640, y - 284) - 52) > 0.001)).toEqual([]);
        expect(beads.slice(0, 2).map(({ radius }) => radius)).toEqual([5, 6.6]);
        expect(name).toEqual({ x: 640, y: 588 });
    });

    it("has six faint orbits, a dial and two rings behind the parts", () => {
        const ends = scenery.lines.filter(({ opacity }) => opacity === 0.2).map(({ points }) => points[0]);
        const marks = scenery.lines.filter(({ opacity }) => opacity === 0.32);

        expect(ends.map(end => Math.round(toAngle(end)))).toEqual([0, 30, 60, 90, 120, 150]);
        expect(ends.map(({ x, y }) => Math.round(Math.hypot(x - 640, y - 284)))).toEqual([228, 228, 228, 228, 228, 228]);
        expect(marks).toHaveLength(24);
        expect(marks.filter(({ points }) => points.map(({ x, y }) => Math.round(Math.hypot(x - 640, y - 284))).join() !== "246,251")).toEqual([]);
        expect(scenery.circles.map(({ radius }) => radius)).toEqual([118, 172]);
        expect(scenery.stars).toEqual([]);
    });

    it("keeps the sky apart from what is behind the parts", () => {
        expect(sky.circles).toEqual([]);
        expect(sky.stars.length).toBeGreaterThan(0);
    });

    it("draws the parts for the number of modules it is given", () => {
        expect(createParts(3)).toEqual(createAtomParts(3));
    });
});
