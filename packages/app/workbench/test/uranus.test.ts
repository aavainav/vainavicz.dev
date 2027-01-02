import { describe, expect, it } from "vitest";

import { createUranus, createUranusParts } from "../src/drawings/uranus";
import { ILine, IPoint } from "../src/models/drawing";

const counts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 20, 24];
const pastSix = counts.filter(count => count > 6);
/** Where the handoff's Uranus has the names, for one to six modules: how far across, how far down, and the side. */
const labels = [
    [[508, 412, -0.5]],
    [[508, 412, -0.5], [770, 158, 0.5]],
    [[508, 412, -0.5], [576, 532, 0], [820, 330, 0.5]],
    [[464, 234, -0.5], [508, 412, -0.5], [770, 158, 0.5], [820, 330, 0.5]],
    [[464, 234, -0.5], [508, 412, -0.5], [706, 42, 0], [770, 158, 0.5], [820, 330, 0.5]],
    [[464, 234, -0.5], [508, 412, -0.5], [576, 532, 0], [706, 42, 0], [770, 158, 0.5], [820, 330, 0.5]]
];

/** How far a point is from the planet's middle. */
function toDistance({ x, y }: IPoint): number {
    return Math.hypot(x - 640, y - 286);
}

/** Turns a point back as it was before the planet was tipped over, 78 degrees anticlockwise, and measures it from the planet's middle. */
function toUpright({ x, y }: IPoint): IPoint {
    const angle = 78 * Math.PI / 180;
    return {
        x: (x - 640) * Math.cos(angle) - (y - 286) * Math.sin(angle),
        y: (x - 640) * Math.sin(angle) + (y - 286) * Math.cos(angle)
    };
}

/** The radius of the ring a point is on. */
function toRingRadius(point: IPoint): number {
    const { x, y } = toUpright(point);
    return Math.hypot(x, y / Math.sin(12 * Math.PI / 180));
}

/** Whether a point of the planet shows: it isn't behind the rings in front, nor behind Shrub. */
function isShown(point: IPoint): boolean {
    const radius = toRingRadius(point);
    const isBehindRings = toUpright(point).y > 0 && radius > 199.5 && radius < 230.5;
    return !isBehindRings && toDistance(point) > 53;
}

/** The length of what shows of a line. */
function toShownLength({ points }: ILine): number {
    return points.slice(1).reduce((sum, point, index) => isShown(point) && isShown(points[index]) ? sum + Math.hypot(point.x - points[index].x, point.y - points[index].y) : sum, 0);
}

/** The streaks of bright cloud among a part's lines. */
function findStreaks(lines: ReadonlyArray<ILine>): ReadonlyArray<ILine> {
    return lines.filter(({ width }) => width === 1.7);
}

/** A line's first, middle and last points, to the one decimal the handoff's files keep. */
function toEnds({ points }: ILine): ReadonlyArray<ReadonlyArray<number>> {
    return [points[0], points[points.length >> 1], points[points.length - 1]].map(({ x, y }) => [Number(x.toFixed(1)), Number(y.toFixed(1))]);
}

/** Points along a name of the length given, through its middle and along its edges. */
function toNamePoints({ side, x, y }: { side: number; x: number; y: number }, length: number): ReadonlyArray<IPoint> {
    return [-8, 0, 8].flatMap(down => Array.from({ length: length / 5 + 1 }, (_, index) => ({ x: x + 2 * side * 5 * index, y: y + down })));
}

describe("createUranusParts", () => {
    it("draws a part for each module, and none for no modules", () => {
        expect(createUranusParts(0)).toEqual([]);

        for (const count of counts) {
            const parts = createUranusParts(count);

            expect(parts).toHaveLength(count);
            // a band has at least its two sides and a line of cloud
            expect(parts.filter(({ lines }) => lines.length < 3)).toEqual([]);
        }
    });

    it("draws the same planet each time", () => {
        for (const count of counts) {
            expect(createUranusParts(count)).toEqual(createUranusParts(count));
        }
    });

    it("puts the names where the handoff's Uranus has them, up to six modules", () => {
        labels.forEach((expected, index) => {
            expect(createUranusParts(index + 1).map(({ label }) => [label.x, label.y, label.side])).toEqual(expected);
        });
    });

    it("shares out the same lines among one to six modules", () => {
        const lineCounts = [1, 2, 3, 6].map(count => createUranusParts(count).map(({ lines }) => lines.length));

        // the number of lines in the handoff's file
        expect(lineCounts).toEqual([[40], [20, 20], [13, 14, 13], [6, 7, 7, 7, 7, 6]]);
    });

    it("draws the bands' edges, the streaks and the clouds where the handoff's Uranus has them", () => {
        const parts = createUranusParts(6).map(({ lines }) => lines);

        expect(parts.slice(1).map(([edge]) => toEnds(edge))).toEqual([
            [[498.7, 356.7], [544.9, 265.8], [539.7, 163.9]],
            [[543.2, 410.5], [602.6, 278.1], [602.2, 132.9]],
            [[603, 439.5], [666.8, 291.7], [668.7, 130.8]],
            [[669.5, 441.2], [726.4, 304.4], [730, 156.2]],
            [[736.2, 411.3], [773.8, 314.4], [778.9, 210.6]]
        ]);
        expect(parts.flatMap(findStreaks).map(toEnds)).toEqual([
            [[503.3, 299.2], [511.4, 269.8], [518.8, 237.8]],
            [[579.6, 229.6], [581.3, 187.5], [580.9, 157.2]],
            [[712.3, 420], [724, 394.5], [738.4, 357.3]],
            [[792.7, 306.5], [795.7, 278.6], [795.7, 259.5]]
        ]);
        // the second cloud of each of the first two bands
        expect(parts.slice(0, 2).map(lines => toEnds(lines.filter(({ opacity }) => opacity < 1)[1]))).toEqual([
            [[483.1, 302.5], [508.6, 259], [503.9, 206.4]],
            [[518, 386.2], [572.9, 267.3], [569.1, 144.8]]
        ]);
    });

    it("shares out about twenty clouds among the bands past six modules, with at least two for each", () => {
        // the middle bands, whose clouds all show
        const cloudCounts = pastSix.map(count => createUranusParts(count)[count >> 1].lines.filter(({ opacity }) => opacity < 1).length);

        expect(cloudCounts).toEqual([3, 3, 2, 2, 2, 2, 2, 2, 2]);
    });

    it("keeps every line on the planet", () => {
        for (const count of counts) {
            const points = createUranusParts(count).flatMap(({ lines }) => lines).flatMap(line => line.points);

            expect(points.filter(point => toDistance(point) > 158.001)).toEqual([]);
        }
    });

    it("tips the planet onto its side, with the first band on the left and the last on the right", () => {
        for (const count of counts) {
            const parts = createUranusParts(count);
            const [start] = parts[0].lines.filter(({ width }) => width === 2)[0].points;
            const [end] = [...parts[count - 1].lines.filter(({ width }) => width === 2).slice(-1)[0].points].reverse();

            expect([start.x, start.y].map(Math.round)).toEqual([485, 253]);
            expect([end.x, end.y].map(Math.round)).toEqual([795, 319]);
        }
    });

    it("makes the bands as wide as each other past six modules", () => {
        for (const count of pastSix) {
            const sides = createUranusParts(count).map(({ lines }) => lines.filter(({ width }) => width === 2)[0].points.map(point => toUpright(point).y));

            sides.forEach((heights, band) => {
                // the rim has a point every half degree, so a band's side can stop just short of its edges
                expect(Math.abs(heights[0] - (316 * band / count - 158))).toBeLessThan(1.5);
                expect(Math.abs(heights[heights.length - 1] - (316 * (band + 1) / count - 158))).toBeLessThan(1.5);
            });
        }
    });

    it("draws clouds in every band, all alike", () => {
        for (const count of counts) {
            for (const { lines } of createUranusParts(count)) {
                const clouds = lines.filter(({ opacity }) => opacity < 1);
                // past six, the last band's second one can be round the far side of the south pole
                expect(clouds.length).toBeGreaterThanOrEqual(1);
                expect(clouds.filter(({ opacity, width }) => opacity !== 0.5 || width !== 1.05)).toEqual([]);
            }
        }
    });

    it("draws the four streaks in the same places however many modules there are, each inside one band", () => {
        const middles = findStreaks(createUranusParts(1)[0].lines).map(({ points }) => points[7]);
        expect(middles).toHaveLength(4);

        for (const count of counts) {
            const parts = createUranusParts(count);
            const streaks = parts.flatMap(({ lines }, band) => findStreaks(lines).map(({ points }) => ({ band, points })));

            expect(streaks).toHaveLength(4);
            streaks.forEach(({ band, points }, index) => {
                expect(Math.hypot(points[7].x - middles[index].x, points[7].y - middles[index].y)).toBeLessThan(6);
                if (count > 6) {
                    // the latitude of each point, by where it is on the planet, against those of the band's edges
                    const edges = [band, band + 1].map(edge => Math.asin((1 - 2 * edge / count) * Math.cos(12 * Math.PI / 180)));
                    const latitudes = points.map(toUpright).map(({ x, y }) => Math.asin((-y * Math.cos(12 * Math.PI / 180) + Math.sqrt(158 * 158 - x * x - y * y) * Math.sin(12 * Math.PI / 180)) / 158));
                    expect(Math.max(...latitudes)).toBeLessThan(band === 0 ? Math.PI / 2 : edges[0] - 0.02);
                    expect(Math.min(...latitudes)).toBeGreaterThan(band === count - 1 ? -Math.PI / 2 : edges[1] + 0.02);
                }
            });
        }
    });

    it("shows some of every band past the rings and Shrub", () => {
        for (const count of counts) {
            const lengths = createUranusParts(count).map(({ lines }) => lines.reduce((sum, line) => sum + toShownLength(line), 0));

            expect(Math.min(...lengths)).toBeGreaterThan(60);
        }
    });

    it("puts the names of the first half on the left and the others on the right past six modules", () => {
        for (const count of pastSix) {
            const sides = createUranusParts(count).map(({ label }) => label.side);

            expect(sides).toEqual(sides.map((_, index) => index < count / 2 ? -0.5 : 0.5));
        }
    });

    it("spaces the names evenly down each side past six modules, those of the bands nearest to a pole in the middle", () => {
        for (const count of pastSix) {
            const heights = createUranusParts(count).map(({ label }) => label.y - 286);
            const left = heights.slice(0, Math.ceil(count / 2));
            const right = heights.slice(Math.ceil(count / 2)).reverse();

            for (const [side, middle] of [[left, -16], [right, 16]] as const) {
                const sorted = [...side].sort((a, b) => a - b);
                sorted.forEach((height, index) => expect(height).toBeCloseTo(middle - 130 + 260 * index / (side.length - 1), 5));
                // each is at least as far from the middle as the one before, but for the step an even number is off it by
                const reaches = side.map(height => Math.abs(height - side[0]));
                expect(reaches.filter((reach, index) => index > 0 && reach < reaches[index - 1] - 0.001)).toEqual([]);
            }
        }
    });

    it("keeps the names clear of the planet and its rings past six modules", () => {
        for (const count of pastSix) {
            for (const { label } of createUranusParts(count)) {
                expect(toNamePoints(label, 130).filter(point => toDistance(point) < 164 || toRingRadius(point) < 233)).toEqual([]);
                // and no further out than they need to be
                expect(Math.min(toDistance(label) - 158, toDistance({ x: label.x - 24 * label.side, y: label.y }) - 158)).toBeLessThan(40);
            }
        }
    });

    it("keeps the names clear of the moons, up to twelve modules", () => {
        const moons = createUranus().scenery.circles.filter(({ isFilled }) => isFilled);

        for (const count of counts.filter(number => number <= 12)) {
            const points = createUranusParts(count).flatMap(({ label }) => toNamePoints(label, 90));

            expect(points.filter(point => moons.some(({ radius, x, y }) => Math.hypot(point.x - x, point.y - y) < radius))).toEqual([]);
        }
    });

    it("leaves room for a line of text between two names on the same side, up to twenty-four modules", () => {
        for (const count of pastSix) {
            for (const side of [-0.5, 0.5]) {
                const heights = createUranusParts(count).map(({ label }) => label).filter(label => label.side === side).map(({ y }) => y).sort((a, b) => a - b);

                expect(heights.slice(1).filter((height, index) => height - heights[index] < 16)).toEqual([]);
            }
        }
    });
});

describe("createUranus", () => {
    const { core, createParts, name, scenery, sky } = createUranus();
    const [area, ...front] = core.front ?? [];
    const back = scenery.lines.slice(-8);

    it("puts Shrub in the middle of the planet and the app's name below it", () => {
        expect(core.disc).toMatchObject({ isFilled: true, radius: 46, x: 640, y: 286 });
        expect(core.halo.filter(({ radius }) => radius <= core.disc.radius)).toEqual([]);
        expect(name).toEqual({ x: 640, y: 600 });
    });

    it("draws four rings in front of the planet, over an area that hides it", () => {
        expect(area).toMatchObject({ isFilled: true, opacity: 1, width: 0 });
        expect(area.points.map(toRingRadius).filter(radius => Math.abs(radius - 199.5) > 0.001 && Math.abs(radius - 230.5) > 0.001)).toEqual([]);
        // it runs along one edge and back along the other, so that it is one band and doesn't cross itself
        expect(toRingRadius(area.points[60])).toBeCloseTo(199.5, 5);
        expect(toRingRadius(area.points[61])).toBeCloseTo(230.5, 5);
        expect(Math.hypot(area.points[61].x - area.points[60].x, area.points[61].y - area.points[60].y)).toBeCloseTo(31, 5);
        expect(front.map(({ points, width }) => [Math.round(toRingRadius(points[0])), width])).toEqual([[202, 1.6], [208, 1], [214, 1], [228, 1.6]]);
        expect(front.flatMap(({ points }) => points).filter(point => toUpright(point).y < -0.001)).toEqual([]);
    });

    it("draws the rings behind the planet above it and below it, joined to those in front", () => {
        expect(back.flatMap(({ points }) => points).filter(point => toDistance(point) < 162 || toUpright(point).y > 0.001)).toEqual([]);
        front.forEach(({ opacity, points, width }, index) => {
            const [below, above] = back.slice(2 * index, 2 * index + 2);
            expect([below, above].map(line => [line.opacity, line.width])).toEqual([[opacity, width], [opacity, width]]);
            expect(toDistance(below.points[0])).toBeCloseTo(toDistance(points[points.length - 1]), 5);
            expect(below.points[0].y).toBeCloseTo(points[points.length - 1].y, 5);
            expect(above.points[above.points.length - 1].y).toBeCloseTo(points[0].y, 5);
            // and they stop just short of the planet
            expect([below.points[below.points.length - 1], above.points[0]].filter(point => toDistance(point) > 173)).toEqual([]);
        });
    });

    it("has five moons, clear of the planet and its rings", () => {
        const moons = scenery.circles.filter(({ isFilled }) => isFilled);

        expect(moons.map(({ radius, x, y }) => [x, y, radius])).toEqual([[408, 170, 11], [906, 96, 9], [872, 424, 10], [398, 418, 7], [782, 508, 6]]);
        expect(moons.filter(moon => toDistance(moon) < 158 + moon.radius || toRingRadius(moon) < 231)).toEqual([]);
    });

    it("leaves few stars behind the planet and its rings", () => {
        const stars = sky.stars.flatMap(({ points }) => points);

        expect(stars.filter(point => toDistance(point) < 158 || toRingRadius(point) < 228).length).toBeLessThan(50);
        expect(stars.length).toBeGreaterThan(2000);
    });

    it("draws the parts for the number of modules it is given", () => {
        expect(createParts(3)).toEqual(createUranusParts(3));
    });
});
