import { describe, expect, it } from "vitest";

import { createWindows, createWindowsParts } from "../src/drawings/windows";
import { IBox } from "../src/models/box";
import { ICircle, ILine, IPart, IPoint } from "../src/models/drawing";

const counts = [1, 2, 3, 4, 5, 6, 7, 8, 12, 20];
/** Every number of modules from seven to twenty-two. */
const manyCounts = Array.from({ length: 16 }, (_, index) => index + 7);
const center: IPoint = { x: 640, y: 280 };
const shrub: IBox = { ...center, height: 52, width: 73 };
/** Where the names are up to six modules, as the handoff's drawing has them. */
const labels: ReadonlyMap<number, ReadonlyArray<ReadonlyArray<number>>> = new Map([
    [1, [[640, 176]]],
    [2, [[414, 364], [866, 364]]],
    [3, [[434, 238], [846, 238], [640, 528]]],
    [4, [[434, 238], [846, 238], [846, 474], [434, 474]]],
    [5, [[490, 169], [790, 169], [902, 387], [640, 529], [378, 387]]],
    [6, [[506, 163], [774, 163], [910, 347], [774, 531], [506, 531], [370, 347]]]
]);

/** The box round a line's points. */
function toBox({ points }: ILine): IBox {
    const across = points.map(({ x }) => x);
    const down = points.map(({ y }) => y);
    const [left, right, top, bottom] = [Math.min(...across), Math.max(...across), Math.min(...down), Math.max(...down)];
    return { height: (bottom - top) / 2, width: (right - left) / 2, x: (left + right) / 2, y: (top + bottom) / 2 };
}

/** The outline of a part's window, the first of its shapes that hides what is behind it. */
function findOutline({ shapes = [] }: IPart): ILine {
    return shapes.flatMap(shape => "points" in shape && "width" in shape && shape.isFilled ? [shape] : [])[0];
}

/** The beads on a part's wire, which come before its window. */
function findBeads(part: IPart): ReadonlyArray<ICircle> {
    const { shapes = [] } = part;
    return shapes.slice(0, shapes.indexOf(findOutline(part))).flatMap(shape => "radius" in shape ? [shape] : []);
}

/** The box of a name of fifteen letters or so. */
function toNameBox({ label: { x, y } }: IPart): IBox {
    return { height: 8, width: 55, x, y };
}

/** Whether two boxes overlap. */
function isOverlapping(first: IBox, second: IBox): boolean {
    return Math.abs(first.x - second.x) < first.width + second.width && Math.abs(first.y - second.y) < first.height + second.height;
}

/** Whether a wire goes behind a box, from points close together along it. */
function isBehind({ points: [from, to] }: ILine, box: IBox): boolean {
    return Array.from({ length: 401 }, (_, index) => index / 400)
        .some(share => isOverlapping(box, { height: 0, width: 0, x: from.x + share * (to.x - from.x), y: from.y + share * (to.y - from.y) }));
}

/** What is inside a part's window, as if the window were in the middle of nowhere and as large as any other. */
function toSymbol(part: IPart): ReadonlyArray<string> {
    const { shapes = [] } = part;
    const { width, x, y } = toBox(findOutline(part));
    const toText = (point: IPoint): string => `${((point.x - x) / width).toFixed(3)} ${((point.y - y) / width).toFixed(3)}`;
    return shapes.slice(findBeads(part).length).flatMap(shape => "radius" in shape ? [toText(shape)] : shape.points.map(toText));
}

describe("createWindowsParts", () => {
    it("draws a window and a wire for each module, and none for no modules", () => {
        expect(createWindowsParts(0)).toEqual([]);

        for (const count of counts) {
            const parts = createWindowsParts(count);

            expect(parts).toHaveLength(count);
            expect(parts.filter(part => part.lines.length !== 1 || !findOutline(part))).toEqual([]);
        }
    });

    it("draws the same windows each time", () => {
        for (const count of counts) {
            expect(createWindowsParts(count)).toEqual(createWindowsParts(count));
        }
    });

    it("puts the names where the handoff's drawing has them up to six modules", () => {
        labels.forEach((expected, count) => {
            expect(createWindowsParts(count).map(({ label: { side, x, y } }) => [x, y, side])).toEqual(expected.map(([x, y]) => [x, y, 0]));
        });
    });

    it("draws the windows as large as the handoff's up to six modules, then smaller as there are more", () => {
        const toWidth = (count: number): number => 2 * toBox(findOutline(createWindowsParts(count)[0])).width;

        expect([1, 2, 3, 4, 5, 6].map(count => Math.round(toWidth(count)))).toEqual([172, 196, 172, 172, 146, 146]);
        expect(manyCounts.filter(count => toWidth(count) >= toWidth(count - 1))).toEqual([]);
    });

    it("draws each wire from the middle of Shrub straight to the edge of its window, whose name is under it", () => {
        for (const part of [...counts, ...manyCounts].flatMap(createWindowsParts)) {
            const { height, width, x, y } = toBox(findOutline(part));
            const { points: [from, to] } = part.lines[0];

            expect(from).toEqual(center);
            expect(Math.max(Math.abs(to.x - x) / width, Math.abs(to.y - y) / height)).toBeCloseTo(1);
            expect((to.x - from.x) * (y - from.y) - (to.y - from.y) * (x - from.x)).toBeCloseTo(0);
            expect(Math.abs(part.label.x - x)).toBeLessThan(0.001);
            expect(part.label.y - y - height).toBeCloseTo(15);
        }
    });

    it("puts three beads on each wire, larger towards the window, where they show", () => {
        for (const count of [...counts, ...manyCounts]) {
            const parts = createWindowsParts(count);
            const boxes = [shrub, ...parts.map(part => toBox(findOutline(part)))];

            for (const part of parts) {
                const beads = findBeads(part);
                const { points: [, to] } = part.lines[0];
                const distance = Math.hypot(to.x - center.x, to.y - center.y);
                const alongs = beads.map(({ x, y }) => Math.hypot(x - center.x, y - center.y));

                expect(beads.map(({ width }) => width)).toEqual([1.7, 2.2, 2.8]);
                expect(alongs).toEqual([...alongs].sort((a, b) => a - b));
                // on the wire: as far from both its ends, together, as they are from each other
                expect(beads.filter(({ x, y }, index) => Math.abs(alongs[index] + Math.hypot(to.x - x, to.y - y) - distance) > 0.001)).toEqual([]);
                expect(beads.filter(({ width, x, y }) => boxes.some(box => isOverlapping(box, { height: width, width, x, y })))).toEqual([]);
            }
        }
    });

    it("uses the six symbols in turn", () => {
        const symbols = createWindowsParts(12).map(toSymbol);

        expect(new Set(symbols.slice(0, 6).map(symbol => symbol.join())).size).toBe(6);
        expect(symbols.slice(6)).toEqual(symbols.slice(0, 6));
    });

    it("keeps each symbol inside its window, under the title bar", () => {
        for (const part of counts.flatMap(createWindowsParts)) {
            const { shapes = [] } = part;
            const { height, width, x, y } = toBox(findOutline(part));
            // the beads, then the window: its outline, the bar, three buttons and two lines
            const symbol = shapes.slice(findBeads(part).length + 7).flatMap(shape => "radius" in shape ? [shape] : shape.points);
            const [bar] = shapes.slice(findBeads(part).length + 1);

            expect(symbol.length).toBeGreaterThan(0);
            expect(symbol.filter(point => Math.abs(point.x - x) > width - 5 || point.y > y + height - 5 || point.y < toBox(bar as ILine).y + 2)).toEqual([]);
        }
    });

    it("puts the windows on two rings past six modules, half of them on the inner one, which come first", () => {
        for (const count of manyCounts) {
            const reaches = createWindowsParts(count).map(part => toBox(findOutline(part))).map(({ x, y }) => Math.hypot((x - 640) / 315, (y - 280) / 236));
            const inside = reaches.slice(0, Math.floor(count / 2));

            expect(Math.max(...inside)).toBeLessThan(0.75);
            expect(reaches.slice(inside.length).filter(reach => Math.abs(reach - 1) > 0.001)).toEqual([]);
        }
    });

    it("keeps every window and name clear of the others, of Shrub and of the app's name, up to twenty-two modules", () => {
        const words: IBox = { height: 22, width: 90, x: 640, y: 588 };

        for (const count of [...counts, ...manyCounts]) {
            const boxes = [shrub, words, ...createWindowsParts(count).flatMap(part => [toBox(findOutline(part)), toNameBox(part)])];

            expect(boxes.filter((box, index) => boxes.slice(0, index).some(other => isOverlapping(box, other)))).toEqual([]);
            expect(boxes.filter(({ height, y }) => y - height < 6)).toEqual([]);
        }
    });

    it("runs no wire behind another window", () => {
        for (const count of [...counts, ...manyCounts]) {
            const parts = createWindowsParts(count);
            const boxes = parts.map(part => toBox(findOutline(part)));

            expect(parts.filter(({ lines: [wire] }, index) => boxes.some((box, other) => other !== index && isBehind(wire, box)))).toEqual([]);
        }
    });
});

describe("createWindows", () => {
    const { core, createParts, name, sky } = createWindows();

    it("draws Shrub as a window in the middle, which hides the wires behind it, with the app's name below", () => {
        const [outline] = core.shapes ?? [];

        expect(outline).toMatchObject({ isFilled: true, opacity: 1 });
        expect(toBox(outline as ILine)).toEqual(shrub);
        expect(name).toEqual({ x: 640, y: 588 });
    });

    it("has a disc for Shrub's label that doesn't show, inside its window", () => {
        const { radius, width, x, y } = core.disc;

        expect(width).toBe(0);
        expect(x).toBe(640);
        expect([y - radius, y + radius].filter(edge => Math.abs(edge - 280) > 52)).toEqual([]);
    });

    it("draws the parts for the number of modules it is given, over a sky of stars", () => {
        expect(createParts(3)).toEqual(createWindowsParts(3));
        expect(sky.stars.length).toBeGreaterThan(0);
    });
});
