import { describe, expect, it } from "vitest";

import { toRadians } from "../src/drawings/numbers";
import { outlineBands, toEvenEdges, toPlanetLines, toRipple } from "../src/drawings/planet";
import { ILine, IPoint } from "../src/models/drawing";
import { IPlanet } from "../src/models/planet";

const planet: IPlanet = { center: { x: 640, y: 286 }, radius: 200, tilt: toRadians(9) };
/** The edges of the six belts in the handoff's Jupiter, whose points these tests expect. */
const belts = [90, 46, 24, 3, -17, -44, -90].map(toRadians);
const counts = [1, 2, 6, 7, 12, 20];

/** A line's first, middle and last points, to the one decimal the handoff's files keep. */
function toEnds({ points }: ILine): ReadonlyArray<ReadonlyArray<number>> {
    return [points[0], points[points.length >> 1], points[points.length - 1]].map(({ x, y }) => [Number(x.toFixed(1)), Number(y.toFixed(1))]);
}

/** How far a point is from the planet's middle. */
function toDistance({ x, y }: IPoint): number {
    return Math.hypot(x - planet.center.x, y - planet.center.y);
}

describe("outlineBands", () => {
    it("draws the edges and the rim where the handoff's Jupiter has them", () => {
        const [first, second, , , , last] = outlineBands(planet, belts);

        expect(first.map(toEnds)).toEqual([
            [[640, 86], [566.7, 99.9], [503.6, 139.7]],
            [[640, 86], [713.3, 99.9], [776.4, 139.7]]
        ]);
        expect(second.map(toEnds)).toEqual([
            [[501.8, 141.6], [640, 165.6], [778.2, 141.6]],
            [[502.3, 140.9], [477.2, 169.9], [458, 203.1]],
            [[777.7, 140.9], [802.8, 169.9], [822, 203.1]]
        ]);
        expect(last.map(toEnds)).toEqual([
            [[498.3, 427.1], [640, 445.7], [781.7, 427.1]],
            [[498.6, 427.4], [563.5, 470.8], [640, 486]],
            [[781.4, 427.4], [716.5, 470.8], [640, 486]]
        ]);
    });

    it("gives every band an edge and both sides of the rim, however many there are", () => {
        for (const count of counts) {
            const bands = outlineBands(planet, toEvenEdges(planet, count));

            expect(bands.map(lines => lines.length)).toEqual([2, ...Array.from({ length: count - 1 }, () => 3)]);
            expect(bands.flat().filter(({ points }) => points.length < 2)).toEqual([]);
        }
    });

    it("keeps every line on the planet", () => {
        for (const count of counts) {
            const points = outlineBands(planet, toEvenEdges(planet, count)).flat().flatMap(line => line.points);

            expect(points.filter(point => toDistance(point) > planet.radius + 0.001)).toEqual([]);
        }
    });
});

describe("toEvenEdges", () => {
    it("runs from pole to pole, with an edge more than there are bands", () => {
        for (const count of counts) {
            const edges = toEvenEdges(planet, count);

            expect(edges).toHaveLength(count + 1);
            expect([edges[0], edges[count]]).toEqual([Math.PI / 2, -Math.PI / 2]);
            expect([...edges].sort((a, b) => b - a)).toEqual(edges);
        }
    });

    it("makes the bands as high as each other in the drawing", () => {
        const bands = outlineBands(planet, toEvenEdges(planet, 20));
        const heights = bands.map(lines => lines[lines.length - 1].points).map(points => points[points.length - 1].y - points[0].y);

        // the rim has a point every half degree, so a band's piece can stop up to two of them short
        expect(Math.max(...heights)).toBeLessThanOrEqual(20.001);
        expect(Math.min(...heights)).toBeGreaterThan(16);
    });
});

describe("toRipple", () => {
    it("rises and falls about its latitude, all the way to the rim on both sides", () => {
        const places = toRipple(0.5, { height: 0.01, shift: 0, waves: 5 });
        const [{ points }] = toPlanetLines(planet, places, { opacity: 1, width: 1 });

        expect(Math.max(...places.map(({ latitude }) => latitude))).toBeCloseTo(0.51, 3);
        expect(Math.min(...places.map(({ latitude }) => latitude))).toBeCloseTo(0.49, 3);
        expect([points[0], points[points.length - 1]].filter(point => toDistance(point) < planet.radius - 1)).toEqual([]);
    });
});

describe("toPlanetLines", () => {
    const style = { opacity: 0.5, width: 1 };

    it("leaves out a line on the far side", () => {
        const places = [170, 180, 190].map(longitude => ({ latitude: 0, longitude: toRadians(longitude) }));

        expect(toPlanetLines(planet, places, style)).toEqual([]);
    });

    it("draws a line that goes behind the planet and comes back as two", () => {
        const places = [0, 30, 60, 180, 300, 330, 360].map(longitude => ({ latitude: 0, longitude: toRadians(longitude) }));

        const lines = toPlanetLines(planet, places, style);

        expect(lines.map(({ opacity, points, width }) => [points.length, opacity, width])).toEqual([[3, 0.5, 1], [3, 0.5, 1]]);
    });

    it("draws a line round the pole that leans towards us whole", () => {
        const places = [-180, -90, 0, 90, 180].map(longitude => ({ latitude: toRadians(85), longitude: toRadians(longitude) }));

        expect(toPlanetLines(planet, places, style).map(({ points }) => points.length)).toEqual([5]);
    });
});
