import { describe, expect, it } from "vitest";

import { createSky } from "../src/drawings/sky";
import { IPoint, IScenery } from "../src/models/drawing";
import { IClearing } from "../src/models/sky";

const clearing: IClearing = { height: 226, share: 0.02, width: 232, x: 640, y: 286 };
const sky = createSky(clearing);

/** Where every star is. */
function toPoints({ stars }: IScenery): ReadonlyArray<IPoint> {
    return stars.flatMap(({ points }) => points);
}

/** The stars inside a clearing. */
function findCleared(scenery: IScenery): ReadonlyArray<IPoint> {
    return toPoints(scenery).filter(({ x, y }) => Math.hypot((x - clearing.x) / clearing.width, (y - clearing.y) / clearing.height) < 0.9);
}

describe("createSky", () => {
    it("draws the same sky each time", () => {
        expect(createSky(clearing)).toEqual(sky);
    });

    it("has all the stars of the arch, however much of it is cleared", () => {
        expect(toPoints(sky).length).toBeGreaterThan(2500);
        expect(toPoints(createSky({ height: 260, share: 0, width: 400, x: 640, y: 286 })).length).toBeGreaterThan(2500);
    });

    it("leaves few stars in the clearing", () => {
        expect(findCleared(sky).length).toBeLessThan(20);
        expect(findCleared(createSky({ ...clearing, share: 1 })).length).toBeGreaterThan(100);
    });

    it("keeps the stars off the headline and the names of the apps", () => {
        const points = toPoints(sky);

        expect(points.filter(({ x, y }) => x < 530 && y > 534)).toEqual([]);
        expect(points.filter(({ x, y }) => x > 1022 && x < 1200 && y > 60 && y < 112)).toEqual([]);
    });

    it("runs past both sides of the canvas, for a wide window", () => {
        const across = toPoints(sky).map(({ x }) => x);

        expect(Math.min(...across)).toBeLessThan(-100);
        expect(Math.max(...across)).toBeGreaterThan(1380);
    });

    it("groups the stars that are drawn alike, a few of them tinted", () => {
        const kinds = sky.stars.map(({ opacity, size, tone }) => `${opacity} ${size} ${tone}`);
        const tones = sky.stars.map(({ tone }) => tone).filter(tone => tone !== undefined);

        expect(new Set(kinds).size).toBe(kinds.length);
        expect(kinds.length).toBeLessThan(60);
        expect([...new Set(tones)].sort()).toEqual([0, 1, 2, 3]);
    });

    it("gives each bright star a cross, but for those in the clearing", () => {
        expect(sky.lines).toHaveLength(14);
        expect(createSky({ height: 100, share: 0, width: 100, x: 258, y: 316 }).lines).toHaveLength(6);
    });
});
