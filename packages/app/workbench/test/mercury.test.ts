import { describe, expect, it } from "vitest";

import { createMercury, createMercuryParts } from "../src/drawings/mercury";
import { ICircle, ILine, IPart, IPoint } from "../src/models/drawing";

const counts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 20, 24];
const pastSix = counts.filter(count => count > 6);
/** Where the handoff's Mercury has the names, for one to six modules: how far across, how far down, and the side. */
const labels = [
    [[804.9, 182.7, 0.5]],
    [[804.9, 182.7, 0.5], [475.1, 389.3, -0.5]],
    [[804.9, 182.7, 0.5], [445.8, 249.4, -0.5], [750.8, 439.1, 0.5]],
    [[529.2, 132.9, -0.5], [804.9, 182.7, 0.5], [475.1, 389.3, -0.5], [750.8, 439.1, 0.5]],
    [[529.2, 132.9, -0.5], [804.9, 182.7, 0.5], [834.2, 322.6, 0.5], [475.1, 389.3, -0.5], [750.8, 439.1, 0.5]],
    [[529.2, 132.9, -0.5], [804.9, 182.7, 0.5], [445.8, 249.4, -0.5], [834.2, 322.6, 0.5], [475.1, 389.3, -0.5], [750.8, 439.1, 0.5]]
];

/** How far a point is from the planet's middle. */
function toDistance({ x, y }: IPoint): number {
    return Math.hypot(x - 640, y - 286);
}

/** The latitude of a point of the drawing, in degrees. */
function toLatitude({ x, y }: IPoint): number {
    const tilt = 8 * Math.PI / 180;
    const towards = Math.sqrt(Math.max(0, 1 - (toDistance({ x, y }) / 178) ** 2));
    return Math.asin((286 - y) / 178 * Math.cos(tilt) + towards * Math.sin(tilt)) * 180 / Math.PI;
}

/** The lines of a part that are craters, their shade or rays, and not the outline of its band. */
function toMarks({ lines }: IPart): ReadonlyArray<ILine> {
    return lines.filter(({ opacity }) => opacity < 1);
}

/** The dots of a part. */
function toDots({ shapes }: IPart): ReadonlyArray<ICircle> {
    return (shapes ?? []).filter(shape => "radius" in shape);
}

/** Every point of the marks, once each, in an order that doesn't depend on how they are shared out. */
function toPlaces(parts: ReadonlyArray<IPart>): ReadonlyArray<string> {
    return [...new Set(parts.flatMap(toMarks).flatMap(({ points }) => points).map(({ x, y }) => `${x.toFixed(3)} ${y.toFixed(3)}`))].sort();
}

describe("createMercuryParts", () => {
    it("draws a part for each module, and none for no modules", () => {
        expect(createMercuryParts(0)).toEqual([]);

        for (const count of counts) {
            expect(createMercuryParts(count)).toHaveLength(count);
        }
    });

    it("draws the same planet each time", () => {
        for (const count of counts) {
            expect(createMercuryParts(count)).toEqual(createMercuryParts(count));
        }
    });

    it("puts the names where the handoff's Mercury has them, up to six modules", () => {
        labels.forEach((expected, index) => {
            const names = createMercuryParts(index + 1).map(({ label }) => [Number(label.x.toFixed(1)), Number(label.y.toFixed(1)), label.side]);

            expect(names).toEqual(expected);
        });
    });

    it("shares out the same lines and dots among one to six modules", () => {
        const parts = [1, 2, 3, 4, 5, 6].map(createMercuryParts);

        // the numbers of lines and dots in the handoff's file
        expect(parts.map(list => list.map(({ lines }) => lines.length))).toEqual([[185], [93, 92], [61, 68, 56], [21, 72, 76, 16], [21, 40, 68, 40, 16], [21, 40, 32, 36, 40, 16]]);
        expect(parts.map(list => list.map(part => toDots(part).length))).toEqual([[7], [3, 4], [3, 2, 2], [1, 2, 4, 0], [1, 2, 2, 2, 0], [1, 2, 0, 2, 2, 0]]);
    });

    it("draws the craters and the rays where the handoff's Mercury has them, each kind in its own style", () => {
        const marks = createMercuryParts(1).flatMap(toMarks);

        // the middle of all the points of each kind in the handoff's file: large craters, small ones, shade, then rays
        const kinds = [
            { opacity: 0.95, width: 1.3, x: 641.18, y: 310.5 },
            { opacity: 0.7, width: 1.05, x: 642.71, y: 287.37 },
            { opacity: 0.55, width: 1, x: 637.29, y: 283.12 },
            { opacity: 0.6, width: 1, x: 646.04, y: 307.19 }
        ];
        for (const { opacity, width, x, y } of kinds) {
            const points = marks.filter(line => line.opacity === opacity && line.width === width).flatMap(line => line.points);
            // a piece's last point is the next one's first, so each counts once
            const places = [...new Map(points.map(point => [`${point.x.toFixed(3)} ${point.y.toFixed(3)}`, point])).values()];

            expect(Math.abs(places.reduce((sum, point) => sum + point.x, 0) / places.length - x)).toBeLessThan(0.15);
            expect(Math.abs(places.reduce((sum, point) => sum + point.y, 0) / places.length - y)).toBeLessThan(0.15);
        }
    });

    it("puts the dots where the handoff's Mercury has them, smaller towards the rim", () => {
        // a dot's line is as thick as the dot's radius, and reaches from its middle to its edge
        const dots = createMercuryParts(1).flatMap(toDots).map(({ width, x, y }) => [x, y, width]);

        [[583.7, 124, 1.3], [644.8, 201.8, 1.9], [533.8, 205.9, 1.7], [722.1, 349.5, 1.8], [501.6, 353.4, 1.5], [490.2, 379, 1.1], [750.2, 393.4, 1.5]].forEach((expected, index) => {
            expected.forEach((value, place) => expect(Math.abs(dots[index][place] - value)).toBeLessThan(0.3));
        });
    });

    it("keeps every line on the planet", () => {
        for (const count of counts) {
            const points = createMercuryParts(count).flatMap(({ lines }) => lines).flatMap(line => line.points);

            expect(points.filter(point => toDistance(point) > 178.001)).toEqual([]);
        }
    });

    it("keeps the craters and the rays in the same places, however many modules there are", () => {
        const places = toPlaces(createMercuryParts(6));

        expect(places.length).toBeGreaterThan(1500);
        for (const count of counts) {
            expect(toPlaces(createMercuryParts(count))).toEqual(places);
        }
    });

    it("gives each crater and ray the colour of whichever band it is on", () => {
        for (const count of pastSix) {
            createMercuryParts(count).forEach((part, band) => {
                // the edges between the bands, on the rim, where the bands are as high as each other
                const [top, bottom] = [band, band + 1].map(edge => Math.asin((1 - 2 * edge / count) * Math.cos(8 * Math.PI / 180)) * 180 / Math.PI);
                // the last point of a piece is the first of the next band's, which joins them
                const latitudes = toMarks(part).flatMap(({ points }) => points.slice(0, -1)).map(toLatitude);

                expect(latitudes.filter(latitude => (band > 0 && latitude > top + 0.01) || (band < count - 1 && latitude < bottom - 0.01))).toEqual([]);
                expect(toDots(part).map(toLatitude).filter(latitude => latitude > top || latitude < bottom)).toEqual([]);
            });
        }
    });

    it("has craters in every band", () => {
        for (const count of counts) {
            const lengths = createMercuryParts(count).map(part => toMarks(part).flatMap(({ points }) => points).filter(point => toDistance(point) > 53).length);

            expect(Math.min(...lengths)).toBeGreaterThan(20);
        }
    });

    it("keeps the seven dots, however many modules there are", () => {
        for (const count of counts) {
            expect(createMercuryParts(count).flatMap(toDots)).toHaveLength(7);
        }
    });

    it("puts the names on the left and the right in turn past six modules, just outside the planet", () => {
        for (const count of pastSix) {
            const names = createMercuryParts(count).map(({ label }) => label);

            expect(names.map(({ side }) => side)).toEqual(names.map((_, index) => index % 2 === 0 ? -0.5 : 0.5));
            expect(names.filter(name => toDistance(name) < 180 || toDistance(name) > 200)).toEqual([]);
        }
    });

    it("leaves room for a line of text between two names on the same side, up to twenty-four modules", () => {
        for (const count of counts) {
            for (const side of [-0.5, 0.5]) {
                const heights = createMercuryParts(count).map(({ label }) => label).filter(label => label.side === side).map(({ y }) => y);

                expect(heights.slice(1).filter((height, index) => height - heights[index] < 16)).toEqual([]);
            }
        }
    });
});

describe("createMercury", () => {
    const { core, createParts, name, scenery, sky } = createMercury();

    it("puts Shrub in the middle of the planet and the app's name below it", () => {
        expect(core.disc).toMatchObject({ isFilled: true, radius: 46, x: 640, y: 286 });
        expect(core.halo.filter(({ radius }) => radius <= core.disc.radius)).toEqual([]);
        expect(name).toEqual({ x: 640, y: 600 });
    });

    it("has the sun a long way off, and no moons", () => {
        expect(scenery.circles.map(({ x, y }) => [x, y])).toEqual([[884, 126]]);
    });

    it("leaves few stars behind the planet", () => {
        const stars = sky.stars.flatMap(({ points }) => points);

        expect(stars.filter(point => toDistance(point) < 178).length).toBeLessThan(40);
        expect(stars.length).toBeGreaterThan(2000);
    });

    it("draws the parts for the number of modules it is given", () => {
        expect(createParts(3)).toEqual(createMercuryParts(3));
    });
});
