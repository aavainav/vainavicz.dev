import { IDrawing, ILabel, ILine, IPart } from "../models/drawing";
import { IPlace, IRingedPlanet } from "../models/planet";

import { createMoon } from "./moon";
import { toRadians, toSteps } from "./numbers";
import { createBackRings, createFrontRings, outlineBands, placeLabelOutside, shareBelts, tipLines, toLatitude, toPlanetLines, toRimLatitude, toRipple } from "./planet";
import { createSky } from "./sky";

/** Defines the heights on the planet's rim that the rings hide the planet between, where `1` is its top and `-1` its bottom. */
interface IHidden {
    /** The lower one. */
    readonly bottom: number;
    /** The higher one. */
    readonly top: number;
}

const planet: IRingedPlanet = {
    center: { x: 640, y: 286 },
    radius: 128,
    ringEdges: { inner: 155, outer: 269 },
    // a broad band of them, the dark gap, a narrower band, and one alone
    rings: [...toSteps(0, 10, 1).map(index => 158 + 4.6 * index), ...toSteps(0, 7, 1).map(index => 216 + 4.6 * index), 266]
        .map((radius, index) => ({ radius, style: [0, 3, 7, 10, 11, 15, 18].includes(index) ? { opacity: 0.9, width: 1.6 } : { opacity: 0.45, width: 1 } })),
    tilt: toRadians(17),
    tip: -12
};
/** The edges of Saturn's own six belts, from the north pole to the south. */
const beltEdges = [90, 54, 30, 6, -18, -46, -90].map(toRadians);
/** How many lines of cloud each of those belts has. */
const beltClouds = [3, 4, 4, 5, 4, 3];
/** Where the names go beside those belts. */
const beltLabels: ReadonlyArray<ILabel> = [
    { side: -0.5, x: 548, y: 148 },
    { side: 0.5, x: 748, y: 168 },
    { side: -0.5, x: 340, y: 330 },
    { side: 0.5, x: 940, y: 204 },
    { side: -0.5, x: 520, y: 402 },
    { side: 0.5, x: 720, y: 428 }
];
/** About how many lines of cloud the planet has past six modules, shared out among its bands, each of which has at least two. */
const cloudCount = 23;
/** About what the rings in front hide of the planet: more of it in the middle, and lower down at its sides. */
const hidden: IHidden = { bottom: -0.46, top: -0.13 };
/** How far above and below the planet's middle the first and last names are, past six modules. */
const labelReach = 130;
/** How much higher the names on the right are, and lower those on the left, as the planet is tipped over. */
const labelShift = 14;

const moons = [
    { craters: [{ radius: 0.26, x: -0.3, y: -0.2 }, { radius: 0.2, x: 0.3, y: 0.25 }, { radius: 0.14, x: 0.1, y: -0.5 }], radius: 14, x: 404, y: 112 },
    { craters: [{ radius: 0.3, x: -0.2, y: 0 }], radius: 8, x: 812, y: 92 },
    { craters: [{ radius: 0.22, x: -0.35, y: -0.25 }, { radius: 0.26, x: 0.3, y: 0.15 }], radius: 10, x: 884, y: 436 },
    { craters: [], radius: 7, x: 470, y: 476 },
    { craters: [], radius: 5, x: 918, y: 128 }
];

/** The lines of cloud in a band, evenly spaced; the second is bolder. */
function createClouds(edges: ReadonlyArray<number>, band: number, count: number): ReadonlyArray<ILine> {
    return toSteps(0, count - 1, 1).flatMap(index => {
        const latitude = toLatitude(edges, band, (index + 1) / (count + 1));
        const style = index === 1 ? { opacity: 0.9, width: 1.5 } : { opacity: 0.55, width: 1.05 };
        return toPlanetLines(planet, toRipple(latitude, { height: 0.004, shift: index, waves: 5 }), style);
    });
}

/** The storm round the north pole, which has six sides. */
function createStorm(): ReadonlyArray<ILine> {
    const places: ReadonlyArray<IPlace> = toSteps(0, 360, 6).map(longitude => ({
        latitude: toRadians(77 - 1.6 * Math.cos(toRadians(6 * longitude))),
        longitude: toRadians(longitude)
    }));
    return toPlanetLines(planet, places, { opacity: 1, width: 1.5 });
}

/** Draws each band between the latitudes given, tipped over, with as many lines of cloud as `clouds` has for it. The storm is always in the first. */
function createBands(edges: ReadonlyArray<number>, labels: ReadonlyArray<ILabel>, clouds: ReadonlyArray<number>): ReadonlyArray<IPart> {
    return outlineBands(planet, edges).map((outline, band) => {
        const lines = [...outline, ...createClouds(edges, band, clouds[band]), ...(band === 0 ? createStorm() : [])];
        return { label: labels[band], lines: tipLines(planet, lines) };
    });
}

/** The edges of the bands past six modules: as high as each other in the drawing, but that the one the rings pass over is higher by what they hide, so that it shows too. */
function toVisibleEdges(count: number): ReadonlyArray<number> {
    const skipped = hidden.top - hidden.bottom;
    const between = toSteps(1, count - 1, 1).map(index => {
        const height = 1 - (2 - skipped) * index / count;
        return toRimLatitude(planet, height > hidden.top ? height : height - skipped);
    });
    return [Math.PI / 2, ...between, -Math.PI / 2];
}

/** Where the names go past six modules: evenly spaced down both sides by turns, from the left, just outside the planet and its rings. */
function placeLabelsOutside(count: number): ReadonlyArray<ILabel> {
    return toSteps(0, count - 1, 1).map(index => {
        const side = index % 2 === 0 ? -1 : 1;
        return placeLabelOutside(planet, side, labelReach * (2 * index / (count - 1) - 1) - side * labelShift);
    });
}

/** Draws Saturn with a part for each module, from the north to the south. Up to six share out its own six belts; past six, each has a band of its own, none of them wholly behind the rings. */
export function createSaturnParts(count: number): ReadonlyArray<IPart> {
    if (count < beltEdges.length) {
        return shareBelts(createBands(beltEdges, beltLabels, beltClouds), count);
    }

    const clouds = Math.max(2, Math.round(cloudCount / count));
    return createBands(toVisibleEdges(count), placeLabelsOutside(count), toSteps(1, count, 1).map(() => clouds));
}

/** Draws Saturn: its bands are an app's modules, with Shrub in the middle, its rings round them both, and five moons and a sky of stars behind it. */
export function createSaturn(): IDrawing {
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
        createParts: createSaturnParts,
        name: { x: 640, y: 600 },
        scenery: {
            circles: layers.flatMap(({ circles }) => circles),
            lines: [...layers.flatMap(({ lines }) => lines), ...createBackRings(planet)],
            stars: []
        },
        sky: createSky({ ...planet.center, height: 236, share: 0.03, width: 290 })
    };
}
