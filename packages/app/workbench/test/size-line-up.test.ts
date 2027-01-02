import { describe, expect, it } from "vitest";

import { createSizeLineUp, createSizeLineUpParts } from "../src/drawings/size-line-up";
import { ICircle, ILine, IPart, IPoint } from "../src/models/drawing";

const counts = Array.from({ length: 24 }, (_, index) => index + 1);
const pastSix = counts.filter(count => count > 6);
/** Where the handoff's line-up has the names, for one to six modules. */
const labels = [
    [[834.8, 178]],
    [[892.4, 390], [684.4, 222]],
    [[746.7, 374], [629.2, 232], [909, 226]],
    [[786.5, 212], [618.1, 212], [923.3, 368], [689.3, 368]],
    [[808.7, 384], [608.1, 218], [931.4, 218], [721.5, 196], [662.3, 362]],
    [[763.7, 384], [599.3, 218], [878.1, 218], [686.9, 196], [640.1, 362], [968.5, 362]]
];
/** How large the handoff's planets are. */
const sizes = [[86], [74, 42], [58, 32, 38], [52, 26, 32, 25], [46, 16, 28, 21, 18], [46, 13, 28, 19, 16, 22]];

/** How thick and how strong the lines on each of the handoff's six planets are, in order, without the areas that make room for the rings. */
const styles = [
    [[1.15, 0.65], [1.5, 0.95], [1.15, 0.65], [1.15, 0.65], [1.5, 0.95], [1.15, 0.65], [1.15, 0.65], [1.5, 0.95], [1.4, 0.95], [1.15, 0.95], [0.9, 0.55], [0.9, 0.41], [0.9, 0.27]],
    Array.from({ length: 7 }, () => [1, 0.95]),
    [...Array.from({ length: 6 }, () => [1.15, 0.7]), [0.9, 0.55], [0.9, 0.41], [0.9, 0.27], ...[1.5, 1, 1, 1.5].flatMap(width => [[width, 0.8], [width, 0.8], [width, 1]])],
    [[1.3, 1], [1.3, 1], [1.3, 1], [0.9, 0.5], [0.9, 0.5], [0.9, 0.5], [0.9, 0.55], [0.9, 0.41], [0.9, 0.27]],
    [[1, 0.6], [1.4, 0.95], [1, 0.6], [1.4, 0.95], [1, 0.6], [1.4, 0.95], [1, 0.6], [0.9, 0.55], [0.9, 0.41], [0.9, 0.27]],
    [...Array.from({ length: 6 }, () => [1.15, 0.7]), [0.9, 0.55], [0.9, 0.41], [0.9, 0.27], ...[1.5, 1.5].flatMap(width => [[width, 0.8], [width, 0.8], [width, 1]])]
];

/** The middle of a closed line, from its planet's middle, in the planet's radii. */
function toMiddle({ points }: ILine, { radius, x, y }: ICircle): ReadonlyArray<number> {
    const around = points.slice(1);
    return [
        (around.reduce((sum, point) => sum + point.x, 0) / around.length - x) / radius,
        (around.reduce((sum, point) => sum + point.y, 0) / around.length - y) / radius
    ].map(distance => Number(distance.toFixed(2)));
}

/** The planet of a part, the first of its shapes. */
function findDisc({ shapes = [] }: IPart): ICircle {
    return shapes.find(shape => "radius" in shape)!;
}

/** The lines on a planet, and its rings. */
function findLines({ shapes = [] }: IPart): ReadonlyArray<ILine> {
    return shapes.flatMap(shape => "points" in shape && "width" in shape ? [shape] : []);
}

/** How far a point is from the middle of a planet. */
function toDistance({ x, y }: IPoint, disc: IPoint): number {
    return Math.hypot(x - disc.x, y - disc.y);
}

/** How far across a part's planet goes, with its rings: where it starts, and where it ends. */
function toSpan(part: IPart): ReadonlyArray<number> {
    const { radius, x } = findDisc(part);
    const across = [x - radius, x + radius, ...findLines(part).flatMap(({ points }) => points.map(point => point.x))];
    return [Math.min(...across), Math.max(...across)];
}

/** The parts in the order of their planets, from the sun. */
function toRow(parts: ReadonlyArray<IPart>): ReadonlyArray<IPart> {
    return [...parts].sort((a, b) => findDisc(a).x - findDisc(b).x);
}

describe("createSizeLineUpParts", () => {
    it("draws a planet for each module, and none for no modules", () => {
        expect(createSizeLineUpParts(0)).toEqual([]);

        for (const count of counts) {
            const parts = createSizeLineUpParts(count);

            expect(parts).toHaveLength(count);
            for (const part of parts) {
                expect(part.shapes?.[0]).toMatchObject({ isFilled: true, opacity: 1, y: 290 });
                // the fewest is the surface of a small ringed or dune planet
                expect(findLines(part).length).toBeGreaterThanOrEqual(3);
            }
        }
    });

    it("draws the same planets each time", () => {
        for (const count of counts) {
            expect(createSizeLineUpParts(count)).toEqual(createSizeLineUpParts(count));
        }
    });

    it("puts the planets and the names where the handoff's line-up has them, up to six modules", () => {
        labels.forEach((expected, index) => {
            const parts = createSizeLineUpParts(index + 1);

            expect(parts.map(part => findDisc(part).radius)).toEqual(sizes[index]);
            parts.forEach((part, place) => {
                const [x, y] = expected[place];
                expect(Math.abs(part.label.x - x)).toBeLessThan(0.06);
                expect(Math.abs(findDisc(part).x - x)).toBeLessThan(0.06);
                expect(part.label).toMatchObject({ side: 0, y });
                expect(part.lines).toEqual([]);
            });
        });
    });

    it("draws as many lines as the handoff's line-up, leaving out the finer ones on small planets", () => {
        const lineCounts = [1, 3, 6].map(count => createSizeLineUpParts(count).map(part => findLines(part).filter(({ isFilled }) => !isFilled).length));

        expect(lineCounts).toEqual([[13], [13, 10, 21], [13, 7, 21, 9, 10, 15]]);
    });

    it("draws each line as thick and as strong as the handoff's line-up", () => {
        const parts = createSizeLineUpParts(6);

        expect(parts.map(part => findDisc(part).width)).toEqual(styles.map(() => 1.9));
        expect(parts.map(part => findLines(part).filter(({ isFilled }) => !isFilled).map(({ opacity, width }) => [width, Number(opacity.toFixed(2))]))).toEqual(styles);
    });

    it("draws the surfaces where the handoff's planets have them", () => {
        const parts = createSizeLineUpParts(6);
        const [giant, cratered, ringed, land, , icy] = parts.map(findLines);
        const [giantDisc, crateredDisc, ringedDisc, landDisc, , icyDisc] = parts.map(findDisc);

        // the storm and its eye, then the craters
        expect(giant.slice(8, 10).map(line => toMiddle(line, giantDisc))).toEqual([[0.36, 0.36], [0.36, 0.36]]);
        expect(cratered.map(line => toMiddle(line, crateredDisc))).toEqual([[-0.35, -0.42], [0.3, -0.55], [0.42, 0.05], [-0.5, 0.2], [-0.05, 0.46], [-0.02, -0.12], [0.55, 0.55]]);
        // the strokes on the land rise to the right, and its coasts are closed
        expect(land.slice(3, 6).map(({ points: [left, right] }) => Number(((right.y - left.y) / landDisc.radius).toFixed(2)))).toEqual([-0.1, -0.1, -0.1]);
        expect(land.slice(0, 3).map(({ points }) => points[0])).toEqual(land.slice(0, 3).map(({ points }) => points[points.length - 1]));
        // a line of cloud sags in its middle, as the icy planet's have no waves
        for (const { points } of icy.slice(0, 6)) {
            expect(points[Math.floor(points.length / 2)].y).toBeGreaterThan(points[0].y);
        }

        // the start of each planet's outermost ring, in degrees round its middle
        const ends = [{ disc: ringedDisc, lines: ringed }, { disc: icyDisc, lines: icy }].map(({ disc, lines }) => {
            const [start] = lines[lines.length - 1].points;
            return Math.round(Math.atan2(start.y - disc.y, start.x - disc.x) * 180 / Math.PI);
        });
        expect(ends).toEqual([-16, 74]);
    });

    it("puts the kinds of planet in one order from the sun, each six more after the ones before", () => {
        for (const count of counts) {
            const parts = createSizeLineUpParts(count);
            const row = toRow(parts).map(part => parts.indexOf(part));
            const laps = [0, 6, 12, 18].flatMap(lap => [1, 4, 3, 0, 2, 5].map(kind => lap + kind));

            expect(row).toEqual(laps.filter(index => index < count));
        }
    });

    it("draws planets of one kind the same size past six modules, smaller than in a line-up of six", () => {
        const six = createSizeLineUpParts(6).map(part => findDisc(part).radius);

        for (const count of pastSix) {
            const radii = createSizeLineUpParts(count).map(part => findDisc(part).radius);

            radii.forEach((radius, index) => {
                expect(radius).toBe(radii[index % 6]);
                expect(radius).toBeLessThan(six[index % 6]);
            });
        }
    });

    it("keeps the planets in the row, past the sun and its rays and apart from each other", () => {
        for (const count of counts) {
            const spans = toRow(createSizeLineUpParts(count)).map(toSpan);

            expect(spans[0][0]).toBeGreaterThan(578);
            expect(spans[count - 1][1]).toBeLessThan(count > 6 ? 940 : 994);
            expect(spans.slice(1).filter(([start], index) => start - spans[index][1] < 2)).toEqual([]);
        }
    });

    it("keeps a planet's surface inside its edge", () => {
        // all but the two kinds with rings
        for (const part of counts.flatMap(count => createSizeLineUpParts(count).filter((_, index) => index % 6 !== 2 && index % 6 !== 5))) {
            const disc = findDisc(part);

            expect(findLines(part).flatMap(({ points }) => points).filter(point => toDistance(point, disc) > disc.radius - 0.39)).toEqual([]);
        }
    });

    it("cuts the lines of cloud off at the edge of the planet, not short of it", () => {
        const [giant] = createSizeLineUpParts(1);
        const disc = findDisc(giant);
        const clouds = findLines(giant).filter(({ points }) => points[0].x < disc.x - 30);

        expect(clouds.length).toBeGreaterThan(5);
        for (const { points } of clouds) {
            expect([points[0], points[points.length - 1]].map(point => toDistance(point, disc).toFixed(3))).toEqual(["85.600", "85.600"]);
        }
    });

    it("draws the far half of the rings behind the planet, and the near half in front of it", () => {
        for (const count of [6, 12, 24]) {
            for (const [index, rings] of [[2, 4], [5, 2]]) {
                const part = createSizeLineUpParts(count)[index];
                const disc = findDisc(part);
                const lines = findLines(part);
                const gaps = lines.flatMap(({ isFilled }, place) => isFilled ? [place] : []);
                expect(gaps).toHaveLength(rings);

                for (const gap of gaps) {
                    // the near half is right after the area that makes room for it, and passes in front of the planet
                    expect(Math.min(...lines[gap + 1].points.map(point => toDistance(point, disc)))).toBeLessThan(disc.radius);
                    // which reaches past it on both sides
                    const middle = toDistance(lines[gap + 1].points[15], disc);
                    const edges = [15, 46].map(place => toDistance(lines[gap].points[place], disc));
                    expect([edges[0] > middle, edges[1] < middle]).toEqual([true, true]);
                    // the far half is cut in two by the planet
                    const back = lines.slice(gap - 2, gap);
                    expect(back.map(({ opacity }) => opacity)).toEqual([0.8, 0.8]);
                    expect(back.flatMap(({ points }) => points).filter(point => toDistance(point, disc) < disc.radius + 1.49)).toEqual([]);
                    // and the two halves meet
                    expect(toDistance(back[1].points[back[1].points.length - 1], lines[gap + 1].points[0])).toBeLessThan(0.001);
                }
            }
        }
    });

    it("flies each name from a pole past six modules, over the row and under it by turns", () => {
        for (const count of pastSix) {
            toRow(createSizeLineUpParts(count)).forEach((part, place) => {
                const { x } = findDisc(part);
                const height = Math.max(findDisc(part).radius, ...findLines(part).flatMap(({ points }) => points.map(({ y }) => Math.abs(y - 290))));
                const [{ points: [foot, top] }] = part.lines;
                const side = place % 2 === 0 ? -1 : 1;

                expect(part.lines).toHaveLength(1);
                expect(part.lines[0]).toMatchObject({ opacity: 0.75, width: 1 });
                expect(part.label).toMatchObject({ side: 0.5, x });
                expect([foot.x, top.x]).toEqual([x, x]);
                // from just outside the planet and its rings to the far edge of the name
                expect(side * (foot.y - 290)).toBeGreaterThan(height + 2);
                expect(side * (top.y - part.label.y)).toBeCloseTo(6, 5);
            });
        }
    });

    it("keeps every name clear of the others, their poles, the planets, the app's name and the list of apps, up to twenty-four modules", () => {
        for (const count of pastSix) {
            const parts = createSizeLineUpParts(count);
            const tallest = Math.max(...parts.flatMap(part => [findDisc(part).radius, ...findLines(part).flatMap(({ points }) => points.map(({ y }) => Math.abs(y - 290)))]));

            for (const { label: { x, y } } of parts) {
                // for a name of thirteen letters or so, past the gap after its pole
                const end = x + 5 + 84;
                const others = parts.filter(({ label }) => label.x !== x);

                expect(others.filter(({ label }) => Math.abs(label.y - y) < 16 && label.x < end && label.x + 89 > x)).toEqual([]);
                expect(others.filter(({ lines: [{ points: [foot, top] }] }) => foot.x > x && foot.x < end && Math.min(foot.y, top.y) < y + 7 && Math.max(foot.y, top.y) > y - 7)).toEqual([]);
                expect(Math.abs(y - 290) - 8).toBeGreaterThan(tallest);
                expect(y).toBeLessThan(495);
                expect(end).toBeLessThan(1030);
                expect(y).toBeGreaterThan(80);
            }
        }
    });
});

describe("createSizeLineUp", () => {
    const { core, createParts, name, scenery, sky } = createSizeLineUp();
    const sun: IPoint = { x: 452, y: 290 };

    it("puts Shrub in the middle of the sun, at the left, and the app's name under the row", () => {
        expect(core).toEqual({ disc: { ...sun, isFilled: true, opacity: 1, radius: 46, width: 1.6 }, halo: [{ ...sun, isFilled: true, opacity: 1, radius: 53, width: 0 }] });
        expect(scenery.circles.map(({ radius, x, y }) => [x, y, radius])).toEqual([[452, 290, 112], [452, 290, 105]]);
        expect(name).toEqual({ x: 770, y: 518 });
    });

    it("has rays round the sun, but none towards the planets", () => {
        const rays = scenery.lines.filter(({ width }) => width === 1.4);

        expect(rays).toHaveLength(31);
        expect(rays.slice(0, 2).map(({ points }) => points.map(point => Math.round(toDistance(point, sun))))).toEqual([[120, 138], [120, 129]]);
        expect(rays.filter(({ points }) => points[1].x > 452 && Math.abs(points[1].y - 290) < 60)).toEqual([]);
    });

    it("has flares inside the sun, clear of Shrub", () => {
        const flares = scenery.lines.filter(({ width }) => width === 1.1);
        const distances = flares.flatMap(({ points }) => points).map(point => toDistance(point, sun));

        expect(flares).toHaveLength(26);
        expect(distances.filter(distance => distance < 63.9 || distance > 100.1)).toEqual([]);
    });

    it("has a dashed line for the row, from the sun to past the last planet", () => {
        const dashes = scenery.lines.filter(({ points, width }) => width === 1 && points[0].y === 290);

        expect(dashes[0].points[0].x).toBe(570);
        expect(dashes[dashes.length - 1].points[1].x).toBeGreaterThan(990);
        expect(dashes.slice(1).filter(({ points }, index) => points[0].x - dashes[index].points[0].x !== 8)).toEqual([]);
    });

    it("draws the parts for the number of modules it is given, over a sky of stars", () => {
        expect(createParts(3)).toEqual(createSizeLineUpParts(3));
        expect(sky.stars.length).toBeGreaterThan(0);
    });
});
