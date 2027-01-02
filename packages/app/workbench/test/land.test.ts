import { describe, expect, it } from "vitest";

import { outlineLand, toCoast, toPlace } from "../src/drawings/land";
import { toRadians } from "../src/drawings/numbers";
import { placePoint } from "../src/drawings/planet";
import { IPlanet } from "../src/models/planet";

const earth: IPlanet = { center: { x: 100, y: 100 }, radius: 50, tilt: 0 };

describe("toPlace", () => {
    it("measures a place from the longitude down the middle", () => {
        expect(toPlace(30, -20, -30)).toEqual({ latitude: toRadians(30), longitude: toRadians(10) });
    });
});

describe("toCoast", () => {
    it("goes all the way round and back, through every corner, with no two places more than two degrees apart", () => {
        const corners = [[0, 0], [10, 0], [10, 7], [0, 0]];
        const coast = toCoast(corners.flat().map(degrees => degrees * 100), 0).map(({ latitude, longitude }) => [latitude, longitude].map(angle => angle * 180 / Math.PI));

        expect(coast[0]).toEqual(coast[coast.length - 1]);
        expect(coast.slice(1).filter(([latitude, longitude], index) => Math.hypot(latitude - coast[index][0], longitude - coast[index][1]) > 2.001)).toEqual([]);
        expect(corners.filter(([latitude, longitude]) => !coast.some(place => Math.hypot(place[0] - latitude, place[1] - longitude) < 0.001))).toEqual([]);
    });
});

describe("outlineLand", () => {
    it("puts each place on the side facing us where it is", () => {
        const coast = [toPlace(0, 0, 0), toPlace(40, 0, 0), toPlace(40, 40, 0)];

        expect(outlineLand(earth, coast)).toEqual(coast.map(place => placePoint(earth, place)).map(({ x, y }) => ({ x, y })));
    });

    it("brings what is on the far side round to the edge, and has no points for land wholly there", () => {
        const [near, far] = outlineLand(earth, [toPlace(0, 60, 0), toPlace(0, 120, 0), toPlace(10, 60, 0)]);

        expect(near.x).toBeCloseTo(100 + 50 * Math.sin(toRadians(60)));
        expect(far.x).toBeCloseTo(150);
        expect(far.y).toBeCloseTo(100);
        expect(outlineLand(earth, [toPlace(0, 170, 0), toPlace(0, 190, 0), toPlace(10, 180, 0)])).toEqual([]);
    });
});
