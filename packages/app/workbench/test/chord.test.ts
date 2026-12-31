import { describe, expect, it } from "vitest";

import { createChord, createChordParts } from "../src/drawings/chord";
import { IBox } from "../src/models/box";
import { ICircle, IPart, IPoint } from "../src/models/drawing";

const counts = [1, 2, 3, 4, 5, 6, 7, 8, 12, 20];
/** Every number of modules from seven to twenty-four. */
const manyCounts = Array.from({ length: 18 }, (_, index) => index + 7);
const center: IPoint = { x: 640, y: 286 };
/** Where the names are up to six modules, as the handoff's drawing has them. */
const labels: ReadonlyMap<number, ReadonlyArray<ReadonlyArray<number>>> = new Map([
    [1, [[640, 61]]],
    [2, [[590.9, 69.8], [696.8, 498.3]]],
    [3, [[578, 74], [640, 511], [717.5, 80.6]]],
    [4, [[565.1, 79], [562.5, 488.8], [727.8, 86.4], [733, 484.2]]],
    [5, [[547, 87.8], [547, 480], [640, 61], [748.5, 98.2], [751.1, 472.8]]],
    [6, [[547, 87.8], [547, 480], [640, 61], [640, 511], [751.1, 99.2], [753.7, 472.3]]]
]);

/** A part's dot, over the round space it clears. */
function findDot({ shapes = [] }: IPart): ICircle {
    return shapes.flatMap(shape => "radius" in shape ? [shape] : [])[1];
}

/** The points of a part's wave. */
function findWave({ lines }: IPart): ReadonlyArray<IPoint> {
    return lines[1].points;
}

/** How far a wave can reach from the string at a point across it. */
function toEdge(x: number): number {
    return 204 * Math.max(0, Math.sin(Math.PI * (x - 330) / 620)) ** 1.15;
}

/** How many times a wave crosses the string between its ends. */
function countCrossings(part: IPart): number {
    // a point on the string itself is on neither side of it
    const heights = findWave(part).map(({ y }) => y - center.y).filter(height => Math.abs(height) > 0.000001);
    return heights.filter((height, index) => index > 0 && height * heights[index - 1] < 0).length;
}

/** The box of a name of fifteen letters or so, on the side of its point that it grows to. */
function toNameBox({ label: { side, x, y } }: IPart): IBox {
    return { height: 8, width: 55, x: x + Math.sign(side) * 60, y };
}

/** Whether two boxes overlap. */
function isOverlapping(first: IBox, second: IBox): boolean {
    return Math.abs(first.x - second.x) < first.width + second.width && Math.abs(first.y - second.y) < first.height + second.height;
}

describe("createChordParts", () => {
    it("draws a wave and a dot for each module, and none for no modules", () => {
        expect(createChordParts(0)).toEqual([]);

        for (const count of counts) {
            const parts = createChordParts(count);

            expect(parts).toHaveLength(count);
            expect(parts.filter(part => part.lines.length < 2 || !findDot(part))).toEqual([]);
        }
    });

    it("draws the same waves each time", () => {
        for (const count of counts) {
            expect(createChordParts(count)).toEqual(createChordParts(count));
        }
    });

    it("puts the names where the handoff's drawing has them up to six modules", () => {
        labels.forEach((expected, count) => {
            const parts = createChordParts(count);

            expect(parts.map(({ label }) => label.side)).toEqual(expected.map(() => 0));
            expect(parts.filter(({ label }, index) => Math.abs(label.x - expected[index][0]) > 0.06 || Math.abs(label.y - expected[index][1]) > 0.06)).toEqual([]);
        });
    });

    it("runs every wave from one end of the string to the other, inside the same edge", () => {
        for (const wave of [...counts, ...manyCounts].flatMap(createChordParts).map(findWave)) {
            const [first, last] = [wave[0], wave[wave.length - 1]];

            expect([first.x, last.x]).toEqual([330, 950]);
            expect(first.y).toBeCloseTo(center.y);
            expect(last.y).toBeCloseTo(center.y);
            expect(wave.filter(({ x, y }) => Math.abs(y - center.y) > toEdge(x) + 0.001)).toEqual([]);
        }
    });

    it("gives each wave a higher pitch than the one before: half a wave more", () => {
        for (const count of [6, 7, 12, 20]) {
            // half a wave more crosses the string once more, but a crossing at its very ends doesn't count
            const crossings = createChordParts(count).map(countCrossings);

            expect(crossings.filter((crossing, index) => crossing !== index && crossing !== index + 1)).toEqual([]);
        }
    });

    it("draws a faint wash in each wave, and its echoes, each lower and fainter than the one before", () => {
        for (const { lines: [wash, wave, ...echoes] } of createChordParts(6)) {
            expect(wash).toEqual({ isSolid: true, opacity: 0.07, points: wave.points, width: 0 });
            expect([wave.opacity, wave.width]).toEqual([1, 2]);
            expect(echoes.map(({ opacity, width }) => [opacity, width])).toEqual([[0.55, 1], [0.38, 1], [0.25, 1]]);
            [174, 144, 114].forEach((height, place) => {
                expect(echoes[place].points.filter(({ x, y }, index) => x !== wave.points[index].x || Math.abs((y - center.y) * 204 - (wave.points[index].y - center.y) * height) > 0.001)).toEqual([]);
            });
        }
    });

    it("draws three echoes in each of the first six waves, then one fewer in each until there are none", () => {
        expect(createChordParts(6).map(({ lines }) => lines.length - 2)).toEqual([3, 3, 3, 3, 3, 3]);
        expect(createChordParts(12).map(({ lines }) => lines.length - 2)).toEqual([3, 3, 3, 3, 3, 3, 2, 1, 0, 0, 0, 0]);
    });

    it("puts each dot on its wave, with room round it", () => {
        for (const part of [...counts, ...manyCounts].flatMap(createChordParts)) {
            const { x, y } = findDot(part);
            const wave = findWave(part);
            // the point after it, and how far between the two it is
            const next = Math.max(1, wave.findIndex(point => point.x >= x));
            const share = (x - wave[next - 1].x) / (wave[next].x - wave[next - 1].x);

            expect(Math.abs(wave[next - 1].y + share * (wave[next].y - wave[next - 1].y) - y)).toBeLessThan(2);
            expect(part.shapes).toEqual([
                { isFilled: true, opacity: 1, radius: 12, width: 0, x, y },
                { isFilled: false, opacity: 1, radius: 3.25, width: 6.5, x, y }
            ]);
        }
    });

    it("spreads the dots evenly along each side of the string past six modules, at the edge of the waves, by turns", () => {
        for (const count of manyCounts) {
            const dots = createChordParts(count).map(findDot);
            const [above, below] = [0, 1].map(side => dots.filter((_, index) => index % 2 === side));

            expect(above.filter(({ y }) => y >= center.y)).toEqual([]);
            expect(below.filter(({ y }) => y <= center.y)).toEqual([]);
            expect(dots.filter(({ x, y }) => Math.abs(Math.abs(y - center.y) - toEdge(x)) > 0.001)).toEqual([]);
            for (const side of [above, below]) {
                expect(side.filter(({ x }, index) => Math.abs(x - 330 - 620 * (index + 1) / (side.length + 1)) > 0.001)).toEqual([]);
            }
        }
    });

    it("grows the names away from the middle past six modules, each near its dot and outside the waves", () => {
        for (const part of manyCounts.flatMap(createChordParts)) {
            const { label } = part;
            const { x, y } = findDot(part);
            const across = Math.abs(x - center.x) < 0.001 ? 0 : Math.sign(x - center.x);

            expect(label.side).toBe(across / 2);
            expect(Math.abs(label.y - center.y)).toBeGreaterThan(toEdge(label.x) + 10);
            expect(Math.hypot(label.x - x, label.y - y)).toBeGreaterThan(20.999);
            expect(Math.hypot(label.x - x, label.y - y)).toBeLessThan(42);
        }
    });

    it("puts the names nearest the ends of the string straight out from the edge of the waves past six modules", () => {
        for (const part of manyCounts.flatMap(count => createChordParts(count).slice(0, 2))) {
            const { label } = part;
            const { x, y } = findDot(part);
            const slope = (toEdge(x + 0.01) - toEdge(x - 0.01)) / 0.02 * Math.sign(center.y - y);

            expect(Math.hypot(label.x - x, label.y - y)).toBeCloseTo(21);
            // at a right angle to the edge, which rises as y falls
            expect(label.x - x - slope * (label.y - y)).toBeCloseTo(0, 2);
        }
    });

    it("keeps every name clear of the others, of the dots, of the app's name and of the top, up to twenty-four modules", () => {
        const words: IBox = { height: 22, width: 90, x: 640, y: 588 };

        for (const count of manyCounts) {
            const parts = createChordParts(count);
            const names = parts.map(toNameBox);
            const dots = parts.map(findDot).map(({ x, y }) => ({ height: 6.5, width: 6.5, x, y }));

            expect(names.filter((box, index) => [words, ...dots, ...names.slice(0, index)].some(other => isOverlapping(box, other)))).toEqual([]);
            expect(names.filter(({ height, y }) => y - height < 6)).toEqual([]);
        }
    });
});

describe("createChord", () => {
    const { core, createParts, name, scenery, sky } = createChord();

    it("draws Shrub as a disc at the middle of the string, with the app's name below", () => {
        expect(core).toEqual({ disc: { isFilled: true, opacity: 1, radius: 46, width: 1.8, x: 640, y: 286 }, halo: [] });
        expect(scenery).toEqual({ circles: [], lines: [{ opacity: 0.3, points: [{ x: 330, y: 286 }, { x: 950, y: 286 }], width: 1 }], stars: [] });
        expect(name).toEqual({ x: 640, y: 588 });
    });

    it("draws the parts for the number of modules it is given, over a sky of stars", () => {
        expect(createParts(3)).toEqual(createChordParts(3));
        expect(sky.stars.length).toBeGreaterThan(0);
    });

    it("leaves few stars behind the waves", () => {
        const stars = sky.stars.flatMap(({ points }) => points);
        const behind = stars.filter(({ x, y }) => Math.hypot((x - center.x) / 330, (y - center.y) / 232) < 0.9);

        expect(behind.length).toBeGreaterThan(0);
        expect(behind.length).toBeLessThan(stars.length * 0.06);
    });
});
