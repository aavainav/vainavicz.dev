import { describe, expect, it } from "vitest";

import { cutArea, cutLine, isInside } from "../src/drawings/area";
import { ILine, IPoint } from "../src/models/drawing";

/** Points, each given as how far across and down it is. */
function toPoints(...points: ReadonlyArray<readonly [number, number]>): ReadonlyArray<IPoint> {
    return points.map(([x, y]) => ({ x, y }));
}

/** A line through points. */
function toLine(...points: ReadonlyArray<readonly [number, number]>): ILine {
    return { opacity: 0.5, points: toPoints(...points), width: 2 };
}

/** How large an area is. */
function toSize(outline: ReadonlyArray<IPoint>): number {
    return Math.abs(outline.reduce((total, { x, y }, index) => {
        const next = outline[(index + 1) % outline.length];
        return total + x * next.y - y * next.x;
    }, 0)) / 2;
}

const square = toPoints([0, 0], [10, 0], [10, 10], [0, 10]);
/** An area with two towers, and a gap between them. */
const towers = toPoints([0, 0], [2, 0], [2, 8], [8, 8], [8, 0], [10, 0], [10, 10], [0, 10]);

describe("isInside", () => {
    it("tells a point inside an area from one outside it", () => {
        expect(toPoints([5, 5], [1, 9], [9, 1]).every(point => isInside(point, square))).toBe(true);
        expect(toPoints([-1, 5], [11, 5], [5, -1], [5, 11]).some(point => isInside(point, square))).toBe(false);
    });

    it("leaves out a hollow in the area", () => {
        expect(isInside({ x: 1, y: 4 }, towers)).toBe(true);
        expect(isInside({ x: 5, y: 4 }, towers)).toBe(false);
    });

    it("counts no edge twice level with a corner", () => {
        const diamond = toPoints([5, 0], [10, 5], [5, 10], [0, 5]);

        expect(isInside({ x: 5, y: 5 }, diamond)).toBe(true);
        expect(isInside({ x: -1, y: 5 }, diamond)).toBe(false);
    });

    it("finds nothing inside an area with no points", () => {
        expect(isInside({ x: 0, y: 0 }, [])).toBe(false);
    });
});

describe("cutLine", () => {
    it("keeps a line that is inside as it is, and none of one that is outside", () => {
        const line = toLine([1, 1], [5, 9], [9, 1]);

        expect(cutLine(line, square)).toEqual([line]);
        expect(cutLine(toLine([11, 1], [15, 9]), square)).toEqual([]);
    });

    it("cuts a line where it goes in and out", () => {
        expect(cutLine(toLine([-5, 5], [15, 5]), square)).toEqual([toLine([0, 5], [10, 5])]);
        expect(cutLine(toLine([5, 5], [5, 20]), square)).toEqual([toLine([5, 5], [5, 10])]);
    });

    it("makes two of a line that goes out and comes back", () => {
        expect(cutLine(toLine([1, 4], [9, 4]), towers)).toEqual([toLine([1, 4], [2, 4]), toLine([8, 4], [9, 4])]);
        expect(cutLine(toLine([5, 5], [5, 15], [6, 15], [6, 5]), square)).toEqual([toLine([5, 5], [5, 10]), toLine([6, 10], [6, 5])]);
    });
});

describe("cutLine, with a point on the outline", () => {
    it("keeps what goes in from there, and nothing that goes out", () => {
        for (const [x, y] of [[10, 5], [5, 10], [0, 5], [5, 0]] as const) {
            expect(cutLine(toLine([x, y], [5, 5]), square)).toEqual([toLine([x, y], [5, 5])]);
            expect(cutLine(toLine([x, y], [2 * x - 5, 2 * y - 5]), square)).toEqual([]);
        }
    });

    it("keeps a line whole that touches the outline and comes back, and none of one that only touches a corner", () => {
        expect(cutLine(toLine([5, 5], [10, 5], [5, 6]), square)).toEqual([toLine([5, 5], [10, 5], [5, 6])]);
        expect(cutLine(toLine([-5, 5], [5, -5]), square)).toEqual([]);
    });

    it("cuts there, on a slanted edge, whatever the rounding", () => {
        const diamond = toPoints([5, 0], [10, 7], [5, 10], [0, 3]);

        for (const share of Array.from({ length: 99 }, (_, index) => (index + 1) / 100)) {
            const x = 5 + 5 * share;
            const y = 7 * share;
            const [cut, ...others] = cutLine(toLine([5, 5], [x, y], [x + 5, y - 5]), diamond);

            expect(others).toEqual([]);
            expect(cut.points[cut.points.length - 1].x).toBeCloseTo(x);
            expect(cut.points[cut.points.length - 1].y).toBeCloseTo(y);
        }
    });
});

describe("cutArea", () => {
    it("keeps an area that is inside another, and none of one that is outside it", () => {
        const inner = toPoints([1, 1], [5, 1], [5, 5]);

        expect(cutArea(inner, square)).toEqual(inner);
        expect(cutArea(toPoints([11, 1], [15, 1], [15, 5]), square)).toEqual([]);
        expect(cutArea([], square)).toEqual([]);
    });

    it("cuts an area to the other's edges", () => {
        const cut = cutArea(toPoints([5, 5], [15, 5], [15, 15], [5, 15]), square);

        expect(toSize(cut)).toBeCloseTo(25);
        expect(cut.filter(({ x, y }) => x < 5 || x > 10 || y < 5 || y > 10)).toEqual([]);
    });

    it("joins the pieces of an area along the edge that cuts it", () => {
        const cut = cutArea(towers, toPoints([0, 0], [10, 0], [10, 6], [0, 6]));

        expect(toSize(cut)).toBeCloseTo(24);
        expect(isInside({ x: 1, y: 3 }, cut)).toBe(true);
        expect(isInside({ x: 5, y: 3 }, cut)).toBe(false);
    });
});
