import { ICore, IDrawing, IPart } from "../models/drawing";
import { IPlace, IPlanet, ISurfaceLine, LineStyle } from "../models/planet";

import { toRadians, toSteps } from "./numbers";
import { cutIntoBands, findBand, outlineBands, placeLabels, placePoint, shareBelts, toEvenEdges, toPlanetDot, toRing } from "./planet";
import { createSky } from "./sky";
import { createSmallSun } from "./small-sun";

/** Defines craters that are as large as each other. */
interface ICraters {
    /** Whether each has a dot in its middle. */
    readonly hasDot: boolean;
    /** Whether each has a line of shade inside its lower edge. */
    readonly hasShade: boolean;
    /** Where they are, from the north to the south: the latitude then the longitude of each, in degrees. */
    readonly places: ReadonlyArray<readonly [number, number]>;
    /** Their radius, in radians. */
    readonly radius: number;
    /** How their edges are drawn. */
    readonly style: LineStyle;
}

const planet: IPlanet = { center: { x: 640, y: 286 }, radius: 178, tilt: toRadians(8) };
/** The edges of Mercury's own six belts, from the north pole to the south. */
const beltEdges = [90, 48, 24, 0, -24, -48, -90].map(toRadians);
const largeStyle: LineStyle = { opacity: 0.95, width: 1.3 };
const smallStyle: LineStyle = { opacity: 0.7, width: 1.05 };
const shadeStyle: LineStyle = { opacity: 0.55, width: 1 };
const rayStyle: LineStyle = { opacity: 0.6, width: 1 };
/** How high a crater is beside its width. */
const craterSquash = 0.95;
/** The angles the shade runs between, along the lower edge. */
const shadeAngles = toSteps(0, 14, 1).map(step => 190 + 160 * step / 14);
/** The handoff's craters, which it placed at random, none over another. */
const craters: ReadonlyArray<ICraters> = [
    {
        hasDot: true,
        hasShade: true,
        places: [[69.8, -66.4], [36.2, 1.9], [32.6, -45.1], [-13.9, 28.4], [-17.7, -54.7], [-29.9, -76.2], [-31.9, 46.8], [-72.7, -66.5]],
        radius: 0.17,
        style: largeStyle
    },
    {
        hasDot: false,
        hasShade: true,
        places: [
            [68.2, 38], [51.3, -69.8], [50, 70.9], [37.6, 46.9], [33.9, -76.1], [8, 76.4], [-1.7, 62.3], [-2.3, -43.9], [-10, -20.9], [-41.2, -16.6],
            [-46.1, 66.2]
        ],
        radius: 0.12,
        style: largeStyle
    },
    {
        hasDot: false,
        hasShade: false,
        places: [
            [27.4, 59.2], [12.9, -72.1], [4.4, 30], [-2.1, -0.2], [-12.9, 45.6], [-21.6, 5.3], [-37.8, -51], [-40, 29.4], [-45.8, 6], [-55.3, -58.9],
            [-57.6, 14.7], [-59.3, -37.4]
        ],
        radius: 0.09,
        style: largeStyle
    },
    {
        hasDot: false,
        hasShade: false,
        places: [
            [55.6, -39.3], [52.2, -3.2], [50.1, 38.2], [50.1, -20.8], [28.6, -24], [24.6, -63.3], [22.5, 28.3], [20.6, 38.9], [12.9, -27], [4.2, -14.2],
            [-14.7, 62.3], [-20, -38], [-26.9, -26.9], [-65.2, 64.4]
        ],
        radius: 0.07,
        style: smallStyle
    },
    {
        hasDot: false,
        hasShade: false,
        places: [
            [62.6, -19.5], [21.7, -31.1], [20.8, 70.2], [14.8, 22.1], [14.3, -58.4], [12.7, 50.3], [11.5, 0.8], [3, 44.6], [2.8, 9.4], [-1.5, 20.4],
            [-2, -71.5], [-3.3, 49.5], [-12.6, -73.2], [-14.3, 13.2], [-20.4, 74.3], [-44.7, -62.7], [-66.3, 37.3], [-67.4, 0.2]
        ],
        radius: 0.05,
        style: smallStyle
    }
];
/** The middles of the two bursts of bright rays. */
const bursts = [toPlace([33, 38]), toPlace([-37, -34])];

const core: ICore = {
    disc: { ...planet.center, isFilled: true, opacity: 1, radius: 46, width: 1.8 },
    halo: [
        { ...planet.center, isFilled: true, opacity: 1, radius: 53, width: 0 },
        { ...planet.center, isFilled: false, opacity: 0.45, radius: 53, width: 1 }
    ]
};

/** The place at a latitude and a longitude in degrees. */
function toPlace([latitude, longitude]: readonly [number, number]): IPlace {
    return { latitude: toRadians(latitude), longitude: toRadians(longitude) };
}

/** The edges of the craters, and the shade inside the larger ones. */
function createCraters(): ReadonlyArray<ISurfaceLine> {
    return craters.flatMap(({ hasShade, places, radius, style }) => places.map(toPlace).flatMap(place => [
        { places: toRing(place, radius, craterSquash), style },
        ...(hasShade ? [{ places: toRing(place, radius * 0.7, craterSquash, shadeAngles), style: shadeStyle }] : [])
    ]));
}

/** The rays of both bursts, long and short by turns. */
function createRays(): ReadonlyArray<ISurfaceLine> {
    return bursts.flatMap(({ latitude, longitude }) => toSteps(0, 14, 1).map(index => {
        const angle = toRadians(24 * index);
        const length = index % 2 === 0 ? 0.28 : 0.42;
        return {
            places: toSteps(0, 7, 1).map(step => 0.07 + length * step / 20).map(distance => ({
                latitude: latitude + distance * Math.sin(angle),
                longitude: longitude + distance * Math.cos(angle) / Math.cos(latitude)
            })),
            style: rayStyle
        };
    }));
}

/** Draws each band between the latitudes given, with what is in it of every crater and ray, and the dots of the craters whose middles are in it. */
function createBands(edges: ReadonlyArray<number>): ReadonlyArray<IPart> {
    const labels = placeLabels(planet, edges);
    const marks = cutIntoBands(planet, edges, [...createCraters(), ...createRays()]);
    const middles = craters.filter(({ hasDot }) => hasDot).flatMap(({ places }) => places.map(toPlace)).filter(place => placePoint(planet, place).isFacing);
    return outlineBands(planet, edges).map((outline, band) => ({
        label: labels[band],
        lines: [...outline, ...marks[band]],
        shapes: middles.filter(({ latitude }) => findBand(edges, latitude) === band).map(place => toPlanetDot(planet, place, 2))
    }));
}

/** Draws Mercury with a part for each module, from the north to the south. Up to six share out its own six belts; past six, each has a band of its own, all as high as each other, and the craters and rays stay where they are. */
export function createMercuryParts(count: number): ReadonlyArray<IPart> {
    return count < beltEdges.length ? shareBelts(createBands(beltEdges), count) : createBands(toEvenEdges(planet, count));
}

/** Draws Mercury: its bands are an app's modules, with Shrub in the middle, craters all over it, and the sun, a long way off, and a sky of stars behind it. */
export function createMercury(): IDrawing {
    return {
        core,
        createParts: createMercuryParts,
        name: { x: 640, y: 600 },
        scenery: createSmallSun({ x: 884, y: 126 }),
        sky: createSky({ ...planet.center, height: 204, share: 0.02, width: 210 })
    };
}
