import { describe, expect, it } from "vitest";

import { createVenus, createVenusParts } from "../src/drawings/venus";
import { ILine, IPoint } from "../src/models/drawing";

const counts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 20, 24];
const pastSix = counts.filter(count => count > 6);
/** Where the handoff's Venus has the names beside its six belts: how far across, how far down, and the side. */
const beltLabels = [[528.3, 115.1, -0.5], [810.3, 163.4, 0.5], [432.3, 236.8, -0.5], [850.6, 322.3, 0.5], [463.3, 400.4, -0.5], [755.6, 454.8, 0.5]];
/** Which of those belts the names are beside, for one to six modules. */
const named = [[1], [1, 4], [1, 2, 5], [0, 1, 4, 5], [0, 1, 3, 4, 5], [0, 1, 2, 3, 4, 5]];
/** Where the handoff's Venus has the clouds of its first and third belts: each piece's first point, its last point, how thick it is and how strongly it is drawn. */
const firstClouds = [
    [530, 126.2, 526, 139, 1.1, 0.62], [752.2, 138.2, 751.5, 127.2, 1.1, 0.62], [541.5, 118.9, 575.9, 145.8, 1.1, 0.62], [725.2, 141.8, 738, 118.6, 1.1, 0.62], [554.1, 112.1, 726.4, 112.3, 1.1, 0.62],
    [566.2, 106.6, 714.5, 106.9, 1.7, 1], [578.4, 102, 702.6, 102.4, 1.1, 0.62], [573.9, 103.6, 704.8, 103.2, 1.1, 0.62], [589.6, 98.7, 689.9, 98.5, 1.1, 0.62], [603.2, 95.6, 677.5, 95.8, 1.1, 0.62]
];
const thirdClouds = [
    [459.1, 216.1, 822.4, 219.9, 1.1, 0.62], [463.7, 205.1, 817.1, 207, 1.1, 0.62], [468.5, 195.4, 810.8, 194.2, 1.7, 1], [480.9, 202.7, 803.4, 199.8, 1.1, 0.62], [502.9, 206.9, 779.8, 204.4, 1.1, 0.62],
    [573, 212.4, 678.5, 212.4, 1.1, 0.62], [446.4, 274.6, 464.3, 288.4, 1.6, 0.95], [818.5, 287, 833.5, 275, 1.6, 0.95], [449.1, 252.1, 830.8, 250.8, 1.05, 0.55], [454.2, 230.9, 825.5, 229.3, 1.05, 0.55]
];

/** How far a point is from the planet's middle. */
function toDistance({ x, y }: IPoint): number {
    return Math.hypot(x - 640, y - 286);
}

/** The pieces of cloud: every line but the edges of the bands and the rim. */
function toClouds(lines: ReadonlyArray<ILine>): ReadonlyArray<ILine> {
    return lines.filter(({ width }) => width !== 1.8 && width !== 2);
}

/** Every step between two points of the lines given, as text, in order. Two pieces of one line never share a step. */
function toLinks(lines: ReadonlyArray<ILine>): ReadonlyArray<string> {
    return lines.flatMap(({ points, width }) => points.slice(1).map((point, index) => [points[index].x, points[index].y, point.x, point.y].map(value => value.toFixed(3)).join(" ") + ` ${width}`)).sort();
}

describe("createVenusParts", () => {
    it("draws a part for each module, and none for no modules", () => {
        expect(createVenusParts(0)).toEqual([]);

        for (const count of counts) {
            const parts = createVenusParts(count);

            expect(parts).toHaveLength(count);
            // a band has at least its two sides and a piece of cloud
            expect(parts.filter(({ lines }) => lines.length < 3)).toEqual([]);
        }
    });

    it("draws the same planet each time", () => {
        for (const count of counts) {
            expect(createVenusParts(count)).toEqual(createVenusParts(count));
        }
    });

    it("puts the names where the handoff's Venus has them, up to six modules", () => {
        named.forEach((belts, index) => {
            const parts = createVenusParts(index + 1);

            parts.forEach(({ label }, part) => {
                const [x, y, side] = beltLabels[belts[part]];
                expect(Math.abs(label.x - x)).toBeLessThan(0.06);
                expect(Math.abs(label.y - y)).toBeLessThan(0.06);
                expect(label.side).toBe(side);
            });
        });
    });

    it("shares out the same lines among one to six modules", () => {
        const lineCounts = [1, 2, 3, 6].map(count => createVenusParts(count).map(({ lines }) => lines.length));

        // the number of lines in the handoff's file
        expect(lineCounts).toEqual([[78], [39, 39], [26, 24, 28], [12, 14, 13, 11, 15, 13]]);
    });

    it("draws the clouds where the handoff's Venus has them", () => {
        const [first, , third] = createVenusParts(6).map(({ lines }) => toClouds(lines).map(({ opacity, points, width }) => [points[0], points[points.length - 1]].flatMap(({ x, y }) => [x, y]).concat(width, opacity)));

        for (const [clouds, expected] of [[first, firstClouds], [third, thirdClouds]]) {
            // each piece of the handoff's is among them, and there are no others
            expect(clouds).toHaveLength(expected.length);
            expect(expected.filter(values => !clouds.some(cloud => cloud.every((value, index) => Math.abs(value - values[index]) < 0.06)))).toEqual([]);
        }
    });

    it("keeps every line on the planet", () => {
        for (const count of counts) {
            const points = createVenusParts(count).flatMap(({ lines }) => lines).flatMap(line => line.points);

            expect(points.filter(point => toDistance(point) > 194.001)).toEqual([]);
        }
    });

    it("draws the same clouds however many modules there are, cut by the bands", () => {
        const expected = toLinks(toClouds(createVenusParts(1)[0].lines));

        for (const count of counts) {
            expect(toLinks(toClouds(createVenusParts(count).flatMap(({ lines }) => lines)))).toEqual(expected);
        }
    });

    it("draws cloud in every band", () => {
        for (const count of counts) {
            const lengths = createVenusParts(count).map(({ lines }) => toLinks(toClouds(lines)).length);

            expect(Math.min(...lengths)).toBeGreaterThan(20);
        }
    });

    it("makes the bands as high as each other past six modules", () => {
        for (const count of pastSix) {
            // the last line of the rim is a band's right side, from its top to its bottom
            const heights = createVenusParts(count).map(({ lines }) => lines.filter(({ width }) => width === 2)[1].points).map(points => points[points.length - 1].y - points[0].y);

            // the rim has a point every half degree, so a side can stop up to two of them short
            expect(Math.max(...heights)).toBeLessThanOrEqual(388 / count + 0.001);
            expect(Math.min(...heights)).toBeGreaterThan(388 / count - 3.5);
        }
    });

    it("puts the names on the left and the right in turn, just outside the planet, past six modules", () => {
        for (const count of pastSix) {
            const names = createVenusParts(count).map(({ label }) => label);

            expect(names.map(({ side }) => side)).toEqual(names.map((_, index) => index % 2 === 0 ? -0.5 : 0.5));
            expect(names.filter(name => toDistance(name) < 198 || toDistance(name) > 216)).toEqual([]);
        }
    });

    it("leaves room for a line of text between two names on the same side, up to twenty-four modules", () => {
        for (const count of counts) {
            for (const side of [-0.5, 0.5]) {
                const heights = createVenusParts(count).map(({ label }) => label).filter(label => label.side === side).map(({ y }) => y);

                expect(heights.slice(1).filter((height, index) => height - heights[index] < 16)).toEqual([]);
            }
        }
    });
});

describe("createVenus", () => {
    const { core, createParts, name, scenery, sky } = createVenus();

    it("puts Shrub in the middle of the planet and the app's name below it", () => {
        expect(core.disc).toMatchObject({ isFilled: true, radius: 46, x: 640, y: 286 });
        // the first hides the clouds round Shrub, and the second is a faint ring at its edge
        expect(core.halo).toEqual([
            { isFilled: true, opacity: 1, radius: 53, width: 0, x: 640, y: 286 },
            { isFilled: false, opacity: 0.45, radius: 53, width: 1, x: 640, y: 286 }
        ]);
        expect(name).toEqual({ x: 640, y: 600 });
    });

    it("has a small sun and no moons, clear of the planet", () => {
        expect(scenery.circles.map(({ x, y }) => [x, y])).toEqual([[896, 122]]);
        expect(scenery.lines).toHaveLength(12);
        expect(scenery.lines.flatMap(({ points }) => points).filter(point => toDistance(point) < 194)).toEqual([]);
    });

    it("leaves few stars behind the planet", () => {
        const stars = sky.stars.flatMap(({ points }) => points);

        expect(stars.filter(point => toDistance(point) < 194).length).toBeLessThan(40);
        expect(stars.length).toBeGreaterThan(2000);
    });

    it("draws the parts for the number of modules it is given", () => {
        expect(createParts(3)).toEqual(createVenusParts(3));
    });
});
