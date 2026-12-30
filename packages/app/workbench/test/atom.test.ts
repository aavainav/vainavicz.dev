import { describe, expect, it } from "vitest";

import { createAtom, createAtomParts } from "../src/drawings/atom";
import { ICircle, ILabel, IPart } from "../src/drawings/drawing";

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

/** The circle that clears the orbits around a part's electron. */
function findElectron({ circles = [] }: IPart): ICircle {
    return circles.find(({ isFilled }) => isFilled)!;
}

/** The angles between each electron and the next one round the atom, in degrees. */
function toGaps(parts: ReadonlyArray<IPart>): ReadonlyArray<number> {
    const angles = parts.map(findElectron)
        .map(({ x, y }) => (Math.atan2(y - 284, x - 640) * 180 / Math.PI + 360) % 360)
        .sort((a, b) => a - b);
    return angles.map((angle, index) => (angles[index + 1] ?? angles[0] + 360) - angle);
}

/** Whether two names of fifteen letters or so would touch. */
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
            expect(parts.filter(({ circles, lines }) => lines.length !== 2 || circles?.length !== 8)).toEqual([]);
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

    it("turns each orbit as far from the next past six modules", () => {
        for (const count of [7, 12, 20]) {
            const tilts = createAtomParts(count).map(findElectron).map(({ x, y }) => (Math.atan2(y - 284, x - 640) * 180 / Math.PI + 360) % 180);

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
            const points = parts.flatMap(({ circles = [], label, lines }) => [...circles, label, ...lines.flatMap(line => line.points)]);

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
        expect(name).toEqual({ x: 640, y: 588 });
    });

    it("has six faint orbits, a dial and two rings behind the parts", () => {
        expect(scenery.lines.filter(({ opacity }) => opacity === 0.2)).toHaveLength(6);
        expect(scenery.lines.filter(({ opacity }) => opacity === 0.32)).toHaveLength(24);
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
