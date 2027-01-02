import { describe, expect, it } from "vitest";

import { createMars, createMarsParts } from "../src/drawings/mars";
import { ILine, IPart, IPoint } from "../src/models/drawing";

const counts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 20, 24];
const pastSix = counts.filter(count => count > 6);
/** Where the handoff's Mars has the names, for one to six modules: how far across, how far down, and the side. */
const labels = [
    [[802.5, 151.4, 0.5]],
    [[802.5, 151.4, 0.5], [456, 393.3, -0.5]],
    [[802.5, 151.4, 0.5], [433, 227.4, -0.5], [754.8, 457.5, 0.5]],
    [[541.8, 106.3, -0.5], [802.5, 151.4, 0.5], [456, 393.3, -0.5], [754.8, 457.5, 0.5]],
    [[541.8, 106.3, -0.5], [802.5, 151.4, 0.5], [854.7, 308.1, 0.5], [456, 393.3, -0.5], [754.8, 457.5, 0.5]],
    [[541.8, 106.3, -0.5], [802.5, 151.4, 0.5], [433, 227.4, -0.5], [854.7, 308.1, 0.5], [456, 393.3, -0.5], [754.8, 457.5, 0.5]]
];

/** How far a point is from the planet's middle. */
function toDistance({ x, y }: IPoint): number {
    return Math.hypot(x - 640, y - 286);
}

/** The lines of a part that aren't its outline: what is on the surface there. */
function toSurface({ lines }: IPart): ReadonlyArray<ILine> {
    return lines.filter(({ width }) => width < 1.8);
}

/** The pieces of every surface line, from one point to the next, as they would be if no band cut them, in an order of their own. */
function toPieces(parts: ReadonlyArray<IPart>): ReadonlyArray<string> {
    return parts.flatMap(toSurface).flatMap(({ opacity, points, width }) =>
        points.slice(1).map((point, index) => [points[index], point].map(({ x, y }) => `${x.toFixed(3)} ${y.toFixed(3)}`).concat(`${opacity} ${width}`).join(" "))).sort();
}

describe("createMarsParts", () => {
    it("draws a part for each module, and none for no modules", () => {
        expect(createMarsParts(0)).toEqual([]);

        for (const count of counts) {
            expect(createMarsParts(count)).toHaveLength(count);
        }
    });

    it("draws the same planet each time", () => {
        for (const count of counts) {
            expect(createMarsParts(count)).toEqual(createMarsParts(count));
        }
    });

    it("puts the names where the handoff's Mars has them, up to six modules", () => {
        labels.forEach((expected, index) => {
            const names = createMarsParts(index + 1).map(({ label }) => label);

            expect(names.map(({ side }) => side)).toEqual(expected.map(([, , side]) => side));
            names.forEach(({ x, y }, place) => {
                expect(Math.abs(x - expected[place][0])).toBeLessThan(0.06);
                expect(Math.abs(y - expected[place][1])).toBeLessThan(0.06);
            });
        });
    });

    it("shares out the same lines and dots among one to six modules", () => {
        const parts = [1, 2, 3, 6].map(createMarsParts);

        // the numbers of them in the handoff's file
        expect(parts.map(part => part.map(({ lines }) => lines.length))).toEqual([[150], [106, 44], [39, 94, 17], [18, 21, 67, 27, 10, 7]]);
        expect(parts.map(part => part.map(({ shapes }) => shapes?.length))).toEqual([[4], [4, 0], [4, 0, 0], [0, 4, 0, 0, 0, 0]]);
    });

    it("draws each belt's own kind of ground", () => {
        // the brightest lines of each belt: the ragged edge of the ice, the rims of nine craters, the outer and inner rings of four volcanoes, the
        // canyon's two walls, three lines of dunes and the edge of the southern ice
        const styles = ["0.95 1.4", "1 1.5", "1 1.6", "1 1.7", "0.8 1.2", "0.95 1.4"];
        const found = createMarsParts(6).map((part, belt) => toSurface(part).filter(({ opacity, width }) => `${opacity} ${width}` === styles[belt]).length);

        expect(found).toEqual([1, 9, 8, 2, 3, 1]);
    });

    it("draws as much on each belt as the handoff's Mars, between the same heights", () => {
        // how long its lines are in all, and its highest and lowest points, in the handoff's file
        const expected = [[987, 90.1, 137.1], [830, 145.7, 205.1], [1379, 222.2, 281.1], [2003, 304.0, 367.3], [2314, 359.3, 450.7], [446, 457.1, 482.0]];

        createMarsParts(6).forEach((part, belt) => {
            const lines = toSurface(part);
            const length = lines.reduce((sum, { points }) => sum + points.slice(1).reduce((total, { x, y }, index) => total + Math.hypot(x - points[index].x, y - points[index].y), 0), 0);
            const heights = lines.flatMap(({ points }) => points).map(({ y }) => y);

            // the file rounds every point to a tenth
            expect(Math.abs(length - expected[belt][0])).toBeLessThan(3);
            expect(Math.abs(Math.min(...heights) - expected[belt][1])).toBeLessThan(0.06);
            expect(Math.abs(Math.max(...heights) - expected[belt][2])).toBeLessThan(0.06);
        });
    });

    it("keeps the same surface however many modules there are, cut where a line passes from one band to another", () => {
        const pieces = toPieces(createMarsParts(6));

        for (const count of counts) {
            expect(toPieces(createMarsParts(count))).toEqual(pieces);
        }
    });

    it("keeps every line on the planet", () => {
        for (const count of counts) {
            const points = createMarsParts(count).flatMap(({ lines }) => lines).flatMap(line => line.points);

            expect(points.filter(point => toDistance(point) > 196.001)).toEqual([]);
        }
    });

    it("gives each module a band as high as the others past six", () => {
        for (const count of pastSix) {
            const rims = createMarsParts(count).map(({ lines }) => lines.filter(({ width }) => width === 2)[0].points);

            rims.forEach((points, index) => {
                // the rim has a point every half degree, so a band's piece can stop up to two of them short at each end
                expect(Math.abs(points[0].y - (90 + 392 * index / count))).toBeLessThan(2);
                expect(Math.abs(points[points.length - 1].y - (90 + 392 * (index + 1) / count))).toBeLessThan(2);
            });
        }
    });

    it("keeps the surface of a band inside it past six modules", () => {
        for (const count of pastSix) {
            const parts = createMarsParts(count);
            // a band's edge down the middle of the planet, where it is lowest: the point of the line there
            const middles = parts.slice(1).map(({ lines }) => lines[0].points.reduce((low, point) => point.y > low.y ? point : low));
            // all but the last point of each line, which is the first of its next piece when the line goes on into another band
            const centers = parts.map(part => toSurface(part).flatMap(({ points }) => points.slice(0, -1)).filter(({ x }) => Math.abs(x - 640) < 12).map(({ y }) => y));

            middles.forEach(({ y }, index) => {
                expect(centers[index].filter(height => height > y + 1)).toEqual([]);
                expect(centers[index + 1].filter(height => height < y - 1)).toEqual([]);
            });
        }
    });

    it("puts a dot in the middle of each of the four largest craters, in the band it is in", () => {
        for (const count of counts) {
            const parts = createMarsParts(count);
            const rims = createMarsParts(6)[1].lines.filter(({ opacity, width }) => opacity === 1 && width === 1.5);
            const dots = parts.flatMap(({ shapes }) => shapes ?? []);

            expect(dots).toHaveLength(4);
            for (const dot of dots) {
                const point = "x" in dot ? dot : { x: 0, y: 0 };
                expect(rims.filter(({ points }) => Math.min(...points.map(({ x, y }) => Math.hypot(x - point.x, y - point.y))) > 5
                    && Math.hypot((points[0].x + points[15].x) / 2 - point.x, (points[0].y + points[15].y) / 2 - point.y) < 1.5)).toHaveLength(1);
            }
        }

        // the eighth of the twenty-four bands is south of every crater
        expect(createMarsParts(24).slice(8).flatMap(({ shapes }) => shapes)).toEqual([]);
    });

    it("leaves room for a line of text between two names on the same side, up to twenty-four modules", () => {
        for (const count of counts) {
            for (const side of [-0.5, 0.5]) {
                const heights = createMarsParts(count).map(({ label }) => label).filter(label => label.side === side).map(({ y }) => y).sort((a, b) => a - b);

                expect(heights.slice(1).filter((height, index) => height - heights[index] < 16)).toEqual([]);
            }
        }
    });
});

describe("createMars", () => {
    const { core, createParts, name, scenery, sky } = createMars();

    it("puts Shrub in the middle of the planet and the app's name below it", () => {
        expect(core.disc).toMatchObject({ isFilled: true, radius: 46, x: 640, y: 286 });
        expect(core.halo.filter(({ radius }) => radius <= core.disc.radius)).toEqual([]);
        expect(name).toEqual({ x: 640, y: 600 });
    });

    it("has two moons, clear of the planet", () => {
        const moons = scenery.circles.filter(({ isFilled }) => isFilled);

        expect(moons.map(({ radius, x, y }) => [x, y, radius])).toEqual([[398, 140, 10], [890, 120, 7]]);
        expect(moons.filter(moon => toDistance(moon) < 196 + moon.radius)).toEqual([]);
    });

    it("leaves few stars behind the planet", () => {
        const stars = sky.stars.flatMap(({ points }) => points);

        expect(stars.filter(point => toDistance(point) < 196).length).toBeLessThan(40);
        expect(stars.length).toBeGreaterThan(2000);
    });

    it("draws the parts for the number of modules it is given", () => {
        expect(createParts(3)).toEqual(createMarsParts(3));
    });
});
