import { describe, expect, it } from "vitest";

import { createNeptune, createNeptuneParts } from "../src/drawings/neptune";
import { ILine, IPart, IPoint } from "../src/models/drawing";

const counts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 20, 24];
const pastSix = counts.filter(count => count > 6);
/** Where the handoff's Neptune has the names of its six belts: how far across, how far down, and the side. */
const beltLabels = [[538.8, 134.4, -0.5], [793.4, 177.4, 0.5], [358, 286, -0.5], [922, 286, 0.5], [476.3, 380.5, -0.5], [748.5, 433.5, 0.5]];
/** Which belts' names it shows, for one to six modules. */
const named = [[1], [1, 4], [1, 2, 5], [0, 1, 4, 5], [0, 1, 3, 4, 5], [0, 1, 2, 3, 4, 5]];
const radians = Math.PI / 180;

/** How far a point is from the planet's middle. */
function toDistance({ x, y }: IPoint): number {
    return Math.hypot(x - 640, y - 286);
}

/** The radius of the ring a point is on. */
function toRingRadius({ x, y }: IPoint): number {
    return Math.hypot(x - 640, (y - 286) / Math.sin(15 * radians));
}

/** The latitude of a point on the side of the planet facing us, in degrees. */
function toLatitude({ x, y }: IPoint): number {
    const across = (x - 640) / 172;
    const up = (286 - y) / 172;
    const towards = Math.sqrt(Math.max(0, 1 - across * across - up * up));
    return Math.asin(up * Math.cos(15 * radians) + towards * Math.sin(15 * radians)) / radians;
}

/** Whether a point of the planet shows: it isn't behind the rings in front, nor behind Shrub. */
function isShown(point: IPoint): boolean {
    const radius = toRingRadius(point);
    return !(point.y > 286 && radius > 213.5 && radius < 264.5) && toDistance(point) > 53;
}

/** The length of what shows of a line. */
function toShownLength({ points }: ILine): number {
    return points.slice(1).reduce((sum, point, index) => isShown(point) && isShown(points[index]) ? sum + Math.hypot(point.x - points[index].x, point.y - points[index].y) : sum, 0);
}

/** The part's lines drawn as thick, and as strongly, as given. */
function findLines({ lines }: IPart, width: number, opacity: number): ReadonlyArray<ILine> {
    return lines.filter(line => Math.abs(line.width - width) < 0.001 && Math.abs(line.opacity - opacity) < 0.001);
}

describe("createNeptuneParts", () => {
    it("draws a part for each module, and none for no modules", () => {
        expect(createNeptuneParts(0)).toEqual([]);

        for (const count of counts) {
            expect(createNeptuneParts(count)).toHaveLength(count);
        }
    });

    it("draws the same planet each time", () => {
        for (const count of counts) {
            expect(createNeptuneParts(count)).toEqual(createNeptuneParts(count));
        }
    });

    it("puts the names where the handoff's Neptune has them, up to six modules", () => {
        named.forEach((belts, index) => {
            const labels = createNeptuneParts(index + 1).map(({ label }) => label);

            expect(labels).toHaveLength(belts.length);
            labels.forEach(({ side, x, y }, place) => {
                const [across, down, expectedSide] = beltLabels[belts[place]];
                expect(Math.abs(x - across)).toBeLessThan(0.051);
                expect(Math.abs(y - down)).toBeLessThan(0.051);
                expect(side).toBe(expectedSide);
            });
        });
    });

    it("shares out the same lines among one to six modules", () => {
        const lineCounts = [1, 2, 3, 6].map(count => createNeptuneParts(count).map(({ lines }) => lines.length));

        // the number of lines in the handoff's file
        expect(lineCounts).toEqual([[82], [40, 42], [26, 29, 27], [12, 14, 14, 15, 16, 11]]);
    });

    it("draws the feathers, the spot and the first belt's clouds where the handoff's Neptune has them", () => {
        const parts = createNeptuneParts(6);
        const toStarts = (lines: ReadonlyArray<ILine>): ReadonlyArray<ReadonlyArray<number>> => lines.map(({ points: [{ x, y }] }) => [Number(x.toFixed(1)), Number(y.toFixed(1))]);

        expect(parts.map(part => toStarts(findLines(part, 1.6, 1)))).toEqual([[[573.1, 147.6], [673.5, 173.2]], [[566.4, 207.3], [721.6, 229.3]], [[753.5, 264.5], [472.3, 258]], [[690.9, 374.1], [474.3, 323.7]], [[671.1, 406.1]], [[603.6, 450.8]]]);
        expect(toStarts(findLines(parts[4], 1.9, 1))).toEqual([[599.4, 412.3]]);
        expect(toStarts(findLines(parts[0], 1, 0.36))).toEqual([[597.2, 121.1], [583.4, 124.4], [569.7, 129.2], [554.2, 137]]);
    });

    it("keeps every line on the planet", () => {
        for (const count of counts) {
            const points = createNeptuneParts(count).flatMap(({ lines }) => lines).flatMap(line => line.points);

            expect(points.filter(point => toDistance(point) > 172.001)).toEqual([]);
        }
    });

    it("gives each module a band as high as the others past six, and keeps all its lines in it", () => {
        for (const count of pastSix) {
            createNeptuneParts(count).forEach(({ lines }, band) => {
                const [top, bottom] = [band, band + 1].map(edge => Math.asin((1 - 2 * edge / count) * Math.cos(15 * radians)) / radians);
                const latitudes = lines.flatMap(({ points }) => points).map(toLatitude);

                // the poles' bands go on past the top and the bottom of the rim; the rim is drawn in steps, so it can stop short of an edge
                expect(Math.max(...latitudes)).toBeLessThan((band === 0 ? 90 : top) + 0.01);
                expect(Math.min(...latitudes)).toBeGreaterThan((band === count - 1 ? -90 : bottom) - 0.01);
            });
        }
    });

    it("draws the dark spot in one part, the one its middle is in, with two curves of cloud below it", () => {
        for (const count of counts) {
            const parts = createNeptuneParts(count);
            const spotted = parts.flatMap((part, index) => findLines(part, 1.9, 1).length > 0 ? [index] : []);
            const heights = parts.map(({ lines }) => lines.flatMap(({ points }) => points).map(toLatitude));

            expect(spotted).toHaveLength(1);
            expect(findLines(parts[spotted[0]], 1.9, 1)[0].points.filter(({ x }) => x >= 640)).toEqual([]);
            expect(Math.max(...heights[spotted[0]])).toBeGreaterThan(-33);
            expect(Math.min(...heights[spotted[0]])).toBeLessThan(-33);

            const [spot] = findLines(parts[spotted[0]], 1.9, 1);
            const curves = [...findLines(parts[spotted[0]], 1.7, 1), ...findLines(parts[spotted[0]], 1.2, 0.7)];
            expect(findLines(parts[spotted[0]], 1.1, 0.65)).toHaveLength(2);
            expect(curves).toHaveLength(2);
            expect(Math.max(...curves.flatMap(({ points }) => points).map(toLatitude))).toBeLessThan(Math.min(...spot.points.map(toLatitude)));
        }
    });

    it("draws a feather in every band but the spot's past six modules, on the left and on the right in turn", () => {
        for (const count of pastSix) {
            createNeptuneParts(count).forEach((part, band) => {
                const feathers = findLines(part, 1.6, 1);
                const isSpotted = findLines(part, 1.9, 1).length > 0;

                expect(feathers).toHaveLength(isSpotted ? 0 : 1);
                expect(feathers.flatMap(({ points }) => points).filter(({ x }) => band % 2 === 0 ? x >= 640 : x <= 640)).toEqual([]);
            });
        }
    });

    it("draws each feather as three lines, each above the one before it and shorter", () => {
        for (const count of pastSix) {
            for (const part of createNeptuneParts(count).filter(({ lines }) => lines.every(({ width }) => width !== 1.9))) {
                const feather = [...findLines(part, 1.6, 1), ...findLines(part, 1.3, 0.76), ...findLines(part, 1, 0.52)];
                const heights = feather.map(({ points }) => toLatitude(points[0]));

                expect(feather).toHaveLength(3);
                expect(heights).toEqual([...heights].sort((a, b) => a - b));
                // the last band's can go round the far side of the planet, so only the others have all their points
                if (feather.every(({ points }) => points.length === 15)) {
                    const lengths = feather.map(({ points }) => points[14].x - points[0].x);
                    expect(lengths).toEqual([...lengths].sort((a, b) => b - a));
                }
            }
        }
    });

    it("draws a feather, and the spot with its clouds, as high as its band has room for past six modules", () => {
        for (const count of [16, 20, 24]) {
            // the first and last bands keep their clouds off the poles
            createNeptuneParts(count).slice(1, -1).forEach((part, index) => {
                const [top, bottom] = [index + 1, index + 2].map(edge => Math.asin((1 - 2 * edge / count) * Math.cos(15 * radians)) / radians);
                const spot = [...findLines(part, 1.9, 1), ...findLines(part, 1.2, 0.7)];
                const marks = spot.length > 0 ? spot : [...findLines(part, 1.6, 1), ...findLines(part, 1, 0.52)];
                const latitudes = marks.flatMap(({ points }) => points).map(toLatitude);

                // none is drawn higher than in the handoff, where a feather is about 4.8 degrees high
                expect(Math.max(...latitudes) - Math.min(...latitudes)).toBeGreaterThan(Math.min(4.5, 0.6 * (top - bottom)));
            });
        }
    });

    it("draws at least two lines of cloud in every band past six modules", () => {
        for (const count of pastSix) {
            expect(createNeptuneParts(count).filter(part => findLines(part, 1, 0.36).length < 2)).toEqual([]);
        }
    });

    it("shows some of every band past the rings and Shrub", () => {
        for (const count of counts) {
            const lengths = createNeptuneParts(count).map(({ lines }) => lines.reduce((sum, line) => sum + toShownLength(line), 0));

            expect(Math.min(...lengths)).toBeGreaterThan(100);
        }
    });

    it("puts the names level with their bands past six modules, on the left and the right in turn, clear of the planet and its rings", () => {
        for (const count of pastSix) {
            createNeptuneParts(count).map(({ label }) => label).forEach(({ side, x, y }, band) => {
                // along the middle of the name and its edges, for as long as a name of twenty letters
                const points = [-8, 0, 8].flatMap(down => [0, 5, 10, 20, 40, 80, 130].map(along => ({ x: x + 2 * side * along, y: y + down })));

                expect(side).toBe(band % 2 === 0 ? -0.5 : 0.5);
                expect(y).toBeCloseTo(286 + 172 * ((2 * band + 1) / count - 1), 5);
                expect(points.filter(point => toDistance(point) < 178 || toRingRadius(point) < 266)).toEqual([]);
            });
        }
    });

    it("leaves room for a line of text between two names on the same side, up to twenty-four modules", () => {
        for (const count of counts) {
            for (const side of [-0.5, 0.5]) {
                const heights = createNeptuneParts(count).map(({ label }) => label).filter(label => label.side === side).map(({ y }) => y).sort((a, b) => a - b);

                expect(heights.slice(1).filter((height, index) => height - heights[index] < 16)).toEqual([]);
            }
        }
    });
});

describe("createNeptune", () => {
    const { core, createParts, name, scenery, sky } = createNeptune();
    const [area, ...front] = core.front ?? [];
    const back = scenery.lines.slice(0, 8);

    it("puts Shrub in the middle of the planet and the app's name below it", () => {
        expect(core.disc).toMatchObject({ isFilled: true, radius: 46, x: 640, y: 286 });
        expect(core.halo.filter(({ radius }) => radius <= core.disc.radius)).toEqual([]);
        expect(name).toEqual({ x: 640, y: 584 });
    });

    it("draws four rings in front of the planet, over an area that hides it, the second and fourth bolder", () => {
        expect(area).toMatchObject({ isFilled: true, opacity: 1, width: 0 });
        expect(front.map(({ points }) => Math.round(toRingRadius(points[0])))).toEqual([216, 232, 238, 262]);
        expect(front.map(({ opacity, width }) => [opacity, width])).toEqual([[0.45, 1], [0.9, 1.6], [0.45, 1], [0.9, 1.6]]);
        expect(front.flatMap(({ points }) => points).filter(({ y }) => y < 285.999)).toEqual([]);
    });

    it("draws the rings behind the planet on both sides of it", () => {
        expect(back.map(({ points }) => Math.round(toRingRadius(points[0])))).toEqual([216, 216, 232, 232, 238, 238, 262, 262]);
        expect(back.flatMap(({ points }) => points).filter(point => toDistance(point) < 176 || point.y > 286.001)).toEqual([]);
    });

    it("has three moons, clear of the planet, its rings and the names", () => {
        const moons = scenery.circles.filter(({ isFilled }) => isFilled);

        expect(moons.map(({ radius, x, y }) => [x, y, radius])).toEqual([[892, 146, 13], [424, 452, 8], [876, 424, 6]]);
        expect(moons.filter(moon => toDistance(moon) < 172 + moon.radius || toRingRadius(moon) < 262)).toEqual([]);
        for (const count of counts) {
            for (const { side, x, y } of createParts(count).map(({ label }) => label)) {
                // as long as a name of eleven letters
                const middle = x + side * 75;
                expect(moons.filter(moon => Math.abs(moon.x - middle) < 37.5 + moon.radius && Math.abs(moon.y - y) < 8 + moon.radius)).toEqual([]);
            }
        }
    });

    it("leaves few stars behind the planet and its rings", () => {
        const stars = sky.stars.flatMap(({ points }) => points);

        expect(stars.filter(point => toDistance(point) < 172 || toRingRadius(point) < 262).length).toBeLessThan(40);
        expect(stars.length).toBeGreaterThan(2000);
    });

    it("draws the parts for the number of modules it is given", () => {
        expect(createParts(3)).toEqual(createNeptuneParts(3));
    });
});
