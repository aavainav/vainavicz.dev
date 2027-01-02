import { IDrawing, ILabel, ILine, IPart } from "../models/drawing";
import { IPlace, IRingedPlanet } from "../models/planet";

import { createMoon } from "./moon";
import { toRadians, toSteps } from "./numbers";
import { createBackRings, createFrontRings, outlineBands, placeLabelOutside, placeLabels, shareBelts, toEvenEdges, toLatitude, toPlanetLines, toRing, toRipple } from "./planet";
import { createSky } from "./sky";

/** Defines a feather of white cloud: three lines, one above the other, each fainter and shorter than the one below it. */
interface IFeather {
    /** How long it is, in degrees of longitude. */
    readonly length: number;
    /** The longitude it starts from, in degrees. */
    readonly start: number;
}

/** Defines a feather in one of Neptune's own belts. */
interface IBeltFeather extends IFeather {
    /** The belt it is in, numbered from the north. */
    readonly belt: number;
    /** How far down the belt it is: `0` is its top edge and `1` its bottom one. */
    readonly share: number;
}

const planet: IRingedPlanet = {
    center: { x: 640, y: 286 },
    radius: 172,
    ringEdges: { inner: 213.5, outer: 264.5 },
    rings: [
        { radius: 216, style: { opacity: 0.45, width: 1 } },
        { radius: 232, style: { opacity: 0.9, width: 1.6 } },
        { radius: 238, style: { opacity: 0.45, width: 1 } },
        { radius: 262, style: { opacity: 0.9, width: 1.6 } }
    ],
    tilt: toRadians(15),
    tip: 0
};
/** The edges of Neptune's own six belts, from the north pole to the south. */
const beltEdges = [90, 50, 27, 4, -20, -46, -90].map(toRadians);
/** How many lines of cloud each of those belts has. */
const beltClouds = [4, 5, 5, 6, 5, 4];
/** The belts whose names are past the ends of the rings, level with the middle of the planet. */
const ringBelts = [2, 3];
/** How far those names are from the middle of the planet. */
const ringLabelReach = 282;
/** The feathers of those belts. */
const beltFeathers: ReadonlyArray<IBeltFeather> = [
    { belt: 0, length: 48, share: 0.62, start: -60 },
    { belt: 0, length: 52, share: 0.82, start: 20 },
    { belt: 1, length: 44, share: 0.35, start: -34 },
    { belt: 1, length: 40, share: 0.7, start: 34 },
    { belt: 2, length: 34, share: 0.3, start: 44 },
    { belt: 2, length: 36, share: 0.6, start: -84 },
    { belt: 3, length: 46, share: 0.78, start: 18 },
    { belt: 4, length: 46, share: 0.3, start: 12 },
    { belt: 3, length: 40, share: 0.5, start: -78 },
    { belt: 5, length: 46, share: 0.3, start: -26 },
    { belt: 5, length: 30, share: 0.52, start: 40 }
];
/** The middle of the dark spot, and of the two curves of cloud below it. */
const spot: IPlace = { latitude: toRadians(-33), longitude: toRadians(-30) };
/** How far the spot and its clouds reach above and below the spot's middle, in radians. */
const spotReach = { bottom: 0.2, top: 0.105 };
/** About how many lines of cloud the planet has past six modules, shared out among its bands, each of which has at least two. */
const cloudCount = 29;
/** The feathers past six modules, one for each band, used in turn: on the left and on the right, clear of Shrub. */
const bandFeathers: ReadonlyArray<IFeather> = [
    { length: 44, start: -74 },
    { length: 44, start: 24 }
];
/** How high a feather is, in radians. */
const featherHeight = 0.085;
/** The latitudes the first and last bands' clouds keep within past six modules, as the far side of the south pole is out of sight. */
const cloudLimits = { bottom: toRadians(-70), top: toRadians(78) };
/** The most of its band that a feather, or the spot with its clouds, may fill past six modules. */
const maxFill = 0.8;

const moons = [
    { craters: [{ radius: 0.26, x: -0.3, y: -0.2 }, { radius: 0.2, x: 0.3, y: 0.25 }, { radius: 0.14, x: 0.1, y: -0.5 }], radius: 13, x: 892, y: 146 },
    { craters: [{ radius: 0.3, x: -0.2, y: 0 }], radius: 8, x: 424, y: 452 },
    { craters: [], radius: 6, x: 876, y: 424 }
];

/** A line of cloud round the planet; each is a little further round than the one before. */
function createCloud(latitude: number, index: number): ReadonlyArray<ILine> {
    return toPlanetLines(planet, toRipple(latitude, { height: 0.004, shift: index, waves: 3 }), { opacity: 0.36, width: 1 });
}

/** A feather round a latitude. `scale` is its height beside that of Neptune's own. */
function createFeather(latitude: number, { length, start }: IFeather, scale: number = 1): ReadonlyArray<ILine> {
    return toSteps(0, 2, 1).flatMap(index => {
        const places = toSteps(0, 14, 1).map(step => step / 14).map(along => ({
            latitude: latitude + scale * (toRadians(1.9) * (index - 1) + 0.018 * Math.sin(Math.PI * along)),
            longitude: toRadians(start + index * 3.5 + (length - index * 5) * along)
        }));
        return toPlanetLines(planet, places, { opacity: 1 - 0.24 * index, width: 1.6 - 0.3 * index });
    });
}

/** The dark spot, with two curves of bright cloud below it. */
function createSpot({ latitude, longitude }: IPlace, scale: number = 1): ReadonlyArray<ILine> {
    const toCurve = (below: number, start: number, length: number): ReadonlyArray<IPlace> => toSteps(0, 12, 1).map(step => step / 12).map(along => ({
        latitude: latitude - scale * (below + 0.02 * Math.sin(Math.PI * along)),
        longitude: longitude + scale * (start + length * along)
    }));
    return [
        ...toPlanetLines(planet, toRing({ latitude, longitude }, 0.2 * scale, 0.5), { opacity: 1, width: 1.9 }),
        ...toPlanetLines(planet, toRing({ latitude, longitude }, 0.145 * scale, 0.5), { opacity: 0.65, width: 1.1 }),
        ...toPlanetLines(planet, toRing({ latitude, longitude }, 0.09 * scale, 0.5), { opacity: 0.65, width: 1.1 }),
        ...toPlanetLines(planet, toCurve(0.135, -0.2, 0.46), { opacity: 1, width: 1.7 }),
        ...toPlanetLines(planet, toCurve(0.17, -0.1, 0.32), { opacity: 0.7, width: 1.2 })
    ];
}

/** The band the middle of the spot is in. */
function findSpotBand(edges: ReadonlyArray<number>): number {
    return edges.slice(1).findIndex(bottom => spot.latitude >= bottom);
}

/** Draws what is on each of Neptune's own six belts. */
function createBeltClouds(): ReadonlyArray<ReadonlyArray<ILine>> {
    const spotted = findSpotBand(beltEdges);
    return beltClouds.map((count, belt) => [
        // the first belt's keep off the pole
        ...toSteps(0, count - 1, 1).flatMap(index => createCloud(toLatitude(beltEdges, belt, belt === 0 ? 0.4 + 0.55 * index / count : (index + 1) / (count + 1)), index)),
        ...beltFeathers.filter(feather => feather.belt === belt).flatMap(feather => createFeather(toLatitude(beltEdges, belt, feather.share), feather)),
        ...(belt === spotted ? createSpot(spot) : [])
    ]);
}

/** Where the names go beside those belts. */
function placeBeltLabels(): ReadonlyArray<ILabel> {
    return placeLabels(planet, beltEdges).map((label, belt) =>
        ringBelts.includes(belt) ? { ...label, x: planet.center.x + 2 * label.side * ringLabelReach, y: planet.center.y } : label);
}

/** Draws what is on each band past six modules: its lines of cloud, then a feather in the middle of it, or the spot in the band it is in, no higher than the band has room for. */
function createBandClouds(edges: ReadonlyArray<number>): ReadonlyArray<ReadonlyArray<ILine>> {
    const count = edges.length - 1;
    const lineCount = Math.max(2, Math.round(cloudCount / count));
    const spotted = findSpotBand(edges);
    return toSteps(0, count - 1, 1).map(band => {
        const top = Math.min(cloudLimits.top, edges[band]);
        const bottom = Math.max(cloudLimits.bottom, edges[band + 1]);
        const toScale = (height: number): number => Math.min(1, maxFill * (top - bottom) / height);
        const middle = (top + bottom) / 2;
        const spotScale = toScale(spotReach.top + spotReach.bottom);
        return [
            ...toSteps(1, lineCount, 1).flatMap(index => createCloud(top - (top - bottom) * index / (lineCount + 1), index - 1)),
            ...(band === spotted
                ? createSpot({ latitude: middle + spotScale * (spotReach.bottom - spotReach.top) / 2, longitude: spot.longitude }, spotScale)
                : createFeather(middle, bandFeathers[band % bandFeathers.length], toScale(featherHeight)))
        ];
    });
}

/** Draws Neptune with a part for each module, from the north to the south. Up to six share out its own six belts; past six, each has a band of its own, all as high as each other. */
export function createNeptuneParts(count: number): ReadonlyArray<IPart> {
    if (count < beltEdges.length) {
        const clouds = createBeltClouds();
        const labels = placeBeltLabels();
        return shareBelts(outlineBands(planet, beltEdges).map((outline, belt) => ({ label: labels[belt], lines: [...outline, ...clouds[belt]] })), count);
    }

    const edges = toEvenEdges(planet, count);
    const clouds = createBandClouds(edges);
    return outlineBands(planet, edges).map((outline, band) => ({
        // level with the middle of its band, on the left and on the right in turn
        label: placeLabelOutside(planet, band % 2 === 0 ? -1 : 1, planet.radius * ((2 * band + 1) / count - 1)),
        lines: [...outline, ...clouds[band]]
    }));
}

/** Draws Neptune: its bands are an app's modules, with Shrub in the middle, its thin rings round them both, and three moons and a sky of stars behind it. */
export function createNeptune(): IDrawing {
    const layers = moons.map(createMoon);
    return {
        core: {
            disc: { ...planet.center, isFilled: true, opacity: 1, radius: 46, width: 1.8 },
            front: createFrontRings(planet),
            halo: [
                { ...planet.center, isFilled: true, opacity: 1, radius: 53, width: 0 },
                { ...planet.center, isFilled: false, opacity: 0.45, radius: 53, width: 1 }
            ]
        },
        createParts: createNeptuneParts,
        name: { x: 640, y: 584 },
        scenery: {
            circles: layers.flatMap(({ circles }) => circles),
            lines: [...createBackRings(planet), ...layers.flatMap(({ lines }) => lines)],
            stars: []
        },
        sky: createSky({ ...planet.center, height: 198, share: 0.02, width: 278 })
    };
}
