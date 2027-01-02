import { ICore, IDrawing, IPart } from "../models/drawing";
import { IPlace, IPlanet, ISurfaceLine, LineStyle } from "../models/planet";

import { createMoon } from "./moon";
import { toRadians, toSteps } from "./numbers";
import { cutIntoBands, findBand, outlineBands, placeLabels, shareBelts, toEvenEdges, toLatitude, toPlanetDot, toRing } from "./planet";
import { createSky } from "./sky";

/** Defines a crater or a volcano. */
interface ICrater extends IPlace {
    /** Its radius, in radians. */
    readonly radius: number;
}

/** Gives the latitude of a line at a longitude, both in degrees. */
type Course = (longitude: number) => number;

const planet: IPlanet = { center: { x: 640, y: 286 }, radius: 196, tilt: toRadians(11) };
/** The edges of Mars's own six belts, from the north pole to the south: the ice cap, the craters, the volcanoes, the canyon, the dunes and the southern ice. */
const beltEdges = [90, 58, 30, 5, -18, -50, -90].map(toRadians);
/** The belt the dunes are in. */
const duneBelt = 4;
/** The radius, in radians, that a crater is wider than if it has a dot in its middle. */
const dottedRadius = 0.07;

const craters = [
    toCrater(46, -62, 0.1),
    toCrater(40, -38, 0.055),
    toCrater(50, -20, 0.075),
    toCrater(38, -8, 0.05),
    toCrater(47, 14, 0.11),
    toCrater(38, 40, 0.07),
    toCrater(51, 50, 0.045),
    toCrater(43, 66, 0.085),
    toCrater(35, -72, 0.05)
];
const volcanoes = [toCrater(18, -46, 0.17), toCrater(20, 30, 0.12), toCrater(14, 62, 0.085), toCrater(12, -76, 0.07)];

const core: ICore = {
    disc: { ...planet.center, isFilled: true, opacity: 1, radius: 46, width: 1.8 },
    halo: [
        { ...planet.center, isFilled: true, opacity: 1, radius: 53, width: 0 },
        { ...planet.center, isFilled: false, opacity: 0.45, radius: 53, width: 1 }
    ]
};
const moons = [
    { craters: [{ radius: 0.3, x: -0.2, y: 0.1 }], radius: 10, x: 398, y: 140 },
    { craters: [], radius: 7, x: 890, y: 120 }
];

/** A crater or a volcano, at a place given in degrees. */
function toCrater(latitude: number, longitude: number, radius: number): ICrater {
    return { latitude: toRadians(latitude), longitude: toRadians(longitude), radius };
}

/** The sine of an angle in degrees. */
function toSine(angle: number): number {
    return Math.sin(toRadians(angle));
}

/** A line round the planet, or part of the way, at the longitudes given, in degrees. */
function toCourse(course: Course, longitudes: ReadonlyArray<number>, style: LineStyle): ISurfaceLine {
    return { places: longitudes.map(longitude => ({ latitude: toRadians(course(longitude)), longitude: toRadians(longitude) })), style };
}

/** The northern ice cap: its valleys, which curl out from the pole, and its ragged edge. */
function createNorthernIce(): ReadonlyArray<ISurfaceLine> {
    const valleys = toSteps(-180, 156, 24).map(start => ({
        places: toSteps(0, 1, 1 / 8).map(along => ({ latitude: toRadians(88 - 22 * along), longitude: toRadians(start + 34 * along) })),
        style: { opacity: 0.7, width: 1.2 }
    }));
    return [...valleys, toCourse(longitude => 64 + 2.6 * toSine(longitude * 7) + 1.5 * toSine(longitude * 13), toSteps(-180, 180, 3), { opacity: 0.95, width: 1.4 })];
}

/** A crater: its rim, and the shade inside the bottom of it. */
function createCrater(crater: ICrater): ReadonlyArray<ISurfaceLine> {
    return [
        { places: toRing(crater, crater.radius, 0.95), style: { opacity: 1, width: 1.5 } },
        { places: toRing(crater, crater.radius * 0.7, 0.95, toSteps(190, 350, 10)), style: { opacity: 0.65, width: 1 } }
    ];
}

/** A volcano: rings up to the crater at its top, and the ridges down its sides. */
function createVolcano(volcano: ICrater): ReadonlyArray<ISurfaceLine> {
    const { latitude, longitude, radius } = volcano;
    const rings = [1, 0.74, 0.5, 0.24].map((share, index) => ({
        places: toRing(volcano, radius * share, 0.9),
        style: index === 0 || index === 3 ? { opacity: 1, width: 1.6 } : { opacity: 0.65, width: 1.05 }
    }));
    const ridges = toSteps(0, 330, 30).map(toRadians).map(angle => ({
        places: [0.55, 0.65, 0.75, 0.85, 0.95].map(share => ({ latitude: latitude + radius * share * 0.9 * Math.sin(angle), longitude: longitude + radius * share * Math.cos(angle) })),
        style: { opacity: 0.5, width: 0.9 }
    }));
    return [...rings, ...ridges];
}

/** The canyon: its two walls, the layers between them, and the gullies below it. */
function createCanyon(): ReadonlyArray<ISurfaceLine> {
    const toNorth: Course = longitude => -3 + 2.2 * Math.sin(longitude * 0.21) + 1.4 * Math.sin(longitude * 0.53);
    const toSouth: Course = longitude => -10 + 2 * Math.sin(longitude * 0.17 + 2) + 1.6 * Math.sin(longitude * 0.61);
    const layers = [0.38, 0.7].map(share => toCourse(longitude => toNorth(longitude) * (1 - share) + toSouth(longitude) * share, toSteps(-66, 64, 2), { opacity: 0.55, width: 1 }));
    const gullies = toSteps(-70, 63, 7).map(start => ({
        places: toSteps(0, 1, 1 / 8).map(along => ({
            latitude: toRadians(toSouth(start) + (-13.5 - toSouth(start)) * along),
            longitude: toRadians(start + 2 * along)
        })),
        style: { opacity: 0.55, width: 1 }
    }));
    return [...[toNorth, toSouth].map(wall => toCourse(wall, toSteps(-72, 70, 2), { opacity: 1, width: 1.7 })), ...layers, ...gullies];
}

/** The dunes: lines of scallops. */
function createDunes(): ReadonlyArray<ISurfaceLine> {
    return toSteps(0, 6, 1).map(index => ({
        places: toSteps(-115, 115, 3).map(toRadians).map(longitude => ({
            latitude: toLatitude(beltEdges, duneBelt, (index + 1) / 8) + 0.028 * Math.abs(Math.sin(longitude * 7 + index * 0.8)) ** 0.7 - 0.014,
            longitude
        })),
        style: index % 2 === 0 ? { opacity: 0.5, width: 1 } : { opacity: 0.8, width: 1.2 }
    }));
}

/** The southern ice: its edge, and the layers inside it. */
function createSouthernIce(): ReadonlyArray<ISurfaceLine> {
    return toSteps(0, 3, 1).map(index => toCourse(
        longitude => -60 - 6.5 * index + 1.8 * toSine(longitude * 6 + index * 50),
        toSteps(-120, 120, 3),
        index === 0 ? { opacity: 0.95, width: 1.4 } : { opacity: 0.6, width: 1.05 }
    ));
}

/** Draws the surface in bands between the latitudes given, each line taking the colour of whichever band it is on. */
function createBands(edges: ReadonlyArray<number>): ReadonlyArray<IPart> {
    const surface = [
        ...createNorthernIce(),
        ...craters.flatMap(createCrater),
        ...volcanoes.flatMap(createVolcano),
        ...createCanyon(),
        ...createDunes(),
        ...createSouthernIce()
    ];
    const labels = placeLabels(planet, edges);
    const lines = cutIntoBands(planet, edges, surface);
    const dotted = craters.filter(({ radius }) => radius > dottedRadius);
    return outlineBands(planet, edges).map((outline, band) => ({
        label: labels[band],
        lines: [...outline, ...lines[band]],
        shapes: dotted.filter(({ latitude }) => findBand(edges, latitude) === band).map(crater => toPlanetDot(planet, crater, 1.6))
    }));
}

/** Draws Mars with a part for each module, from the north to the south. Up to six share out its own six belts; past six, each has a band of its own, all as high as each other, over the same surface. */
export function createMarsParts(count: number): ReadonlyArray<IPart> {
    return count < beltEdges.length ? shareBelts(createBands(beltEdges), count) : createBands(toEvenEdges(planet, count));
}

/** Draws Mars: its bands are an app's modules, with Shrub in the middle, and its two moons and a sky of stars behind it. */
export function createMars(): IDrawing {
    const layers = moons.map(createMoon);
    return {
        core,
        createParts: createMarsParts,
        name: { x: 640, y: 600 },
        scenery: {
            circles: layers.flatMap(({ circles }) => circles),
            lines: layers.flatMap(({ lines }) => lines),
            stars: []
        },
        sky: createSky({ ...planet.center, height: 222, share: 0.02, width: 228 })
    };
}
