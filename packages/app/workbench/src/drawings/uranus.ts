import { IDrawing, ILabel, ILine, IPart } from "../models/drawing";
import { IPlace, IRingedPlanet } from "../models/planet";

import { createMoon } from "./moon";
import { toRadians, toSteps } from "./numbers";
import { createBackRings, createFrontRings, outlineBands, placeLabelOutside, shareBelts, tipLines, toEvenEdges, toLatitude, toPlanetLines, toRipple } from "./planet";
import { createSky } from "./sky";

/** Defines a streak of bright cloud. */
interface IStreak extends IPlace {
    /** How far round the planet it runs, in radians. */
    readonly length: number;
}

const planet: IRingedPlanet = {
    center: { x: 640, y: 286 },
    radius: 158,
    ringEdges: { inner: 199.5, outer: 230.5 },
    rings: [202, 208, 214, 228].map((radius, index) => ({ radius, style: index % 3 === 0 ? { opacity: 0.9, width: 1.6 } : { opacity: 0.45, width: 1 } })),
    tilt: toRadians(12),
    // on its side, so its north pole is on the left
    tip: -78
};
/** The edges of Uranus's own six belts, from the north pole to the south. */
const beltEdges = [90, 50, 26, 2, -22, -48, -90].map(toRadians);
/** How many lines of cloud each of those belts has. */
const beltClouds = [3, 3, 4, 4, 3, 3];
/** Where the names go beside those belts. */
const beltLabels: ReadonlyArray<ILabel> = [
    { side: -0.5, x: 464, y: 234 },
    { side: -0.5, x: 508, y: 412 },
    { side: 0, x: 576, y: 532 },
    { side: 0, x: 706, y: 42 },
    { side: 0.5, x: 770, y: 158 },
    { side: 0.5, x: 820, y: 330 }
];
/** About how many lines of cloud the planet has past six modules, shared out among its bands, with at least two for each. */
const cloudCount = 20;
/** The four streaks, each from what is its left end before the planet is tipped over. */
const streaks: ReadonlyArray<IStreak> = [[66, -40, 60], [38, 20, 46], [-33.7, -62, 40], [-64.8, 10, 50]]
    .map(([latitude, longitude, length]) => ({ latitude: toRadians(latitude), length: toRadians(length), longitude: toRadians(longitude) }));
/** How far the middle of a streak is north of its ends, in radians. */
const streakRise = 0.012;
/** The room a streak keeps from the edges of its band, in radians. */
const streakGap = 0.025;
/** How far above and below the middle of their side the first and last names there are, past six modules. */
const labelReach = 130;
/** How much higher the names on the left are, and lower those on the right, as the poles are. */
const labelShift = 16;

const moons = [
    { craters: [{ radius: 0.26, x: -0.3, y: -0.2 }, { radius: 0.2, x: 0.3, y: 0.25 }, { radius: 0.14, x: 0.1, y: -0.5 }], radius: 11, x: 408, y: 170 },
    { craters: [{ radius: 0.3, x: -0.2, y: 0 }], radius: 9, x: 906, y: 96 },
    { craters: [{ radius: 0.22, x: -0.35, y: -0.25 }, { radius: 0.26, x: 0.3, y: 0.15 }], radius: 10, x: 872, y: 424 },
    { craters: [], radius: 7, x: 398, y: 418 },
    { craters: [], radius: 6, x: 782, y: 508 }
];

/** The lines of cloud in a band, evenly spaced and all as faint as each other. */
function createClouds(edges: ReadonlyArray<number>, band: number, count: number): ReadonlyArray<ILine> {
    return toSteps(0, count - 1, 1).flatMap(index => {
        const latitude = toLatitude(edges, band, (index + 1) / (count + 1));
        return toPlanetLines(planet, toRipple(latitude, { height: 0.002, shift: index, waves: 3 }), { opacity: 0.5, width: 1.05 });
    });
}

/** The streaks in a band: those whose place on the planet is in it, moved off its edges if they are too near one. */
function createStreaks(edges: ReadonlyArray<number>, band: number): ReadonlyArray<ILine> {
    const [top, bottom] = [edges[band], edges[band + 1]];
    return streaks.filter(({ latitude }) => latitude < top && latitude >= bottom).flatMap(({ latitude, length, longitude }) => {
        const level = Math.max(bottom + streakGap, Math.min(top - streakGap - streakRise, latitude));
        const places = toSteps(0, 14, 1).map(step => step / 14).map(along => ({
            latitude: level + streakRise * Math.sin(Math.PI * along),
            longitude: longitude + length * along
        }));
        return toPlanetLines(planet, places, { opacity: 1, width: 1.7 });
    });
}

/** Draws each band between the latitudes given, tipped over, with as many lines of cloud as `clouds` has for it. */
function createBands(edges: ReadonlyArray<number>, labels: ReadonlyArray<ILabel>, clouds: ReadonlyArray<number>): ReadonlyArray<IPart> {
    return outlineBands(planet, edges).map((outline, band) => ({
        label: labels[band],
        lines: tipLines(planet, [...outline, ...createClouds(edges, band, clouds[band]), ...createStreaks(edges, band)])
    }));
}

/** Where the names of the bands on one side go past six modules, from the pole inwards: evenly spaced down that side, the pole's in the middle and the others on either side of it by turns. */
function placeSide(side: -1 | 1, count: number): ReadonlyArray<ILabel> {
    const middle = Math.floor((count - 1) / 2);
    return toSteps(0, count - 1, 1).map(index => {
        const place = middle + (index % 2 === 0 ? -index / 2 : (index + 1) / 2);
        const level = labelReach * (2 * place / (count - 1) - 1) - labelShift;
        // the right side is the left one turned halfway round
        return placeLabelOutside(planet, side, -side * level);
    });
}

/** Where the names go past six modules: the northern half of the bands on the left, and the southern half on the right. */
function placeLabelsOutside(count: number): ReadonlyArray<ILabel> {
    const northern = Math.ceil(count / 2);
    return [...placeSide(-1, northern), ...[...placeSide(1, count - northern)].reverse()];
}

/** Draws Uranus with a part for each module, from the north, on its left, to the south. Up to six share out its own six belts; past six, each has a band of its own, all as wide as each other. */
export function createUranusParts(count: number): ReadonlyArray<IPart> {
    if (count < beltEdges.length) {
        return shareBelts(createBands(beltEdges, beltLabels, beltClouds), count);
    }

    const clouds = Math.max(2, Math.round(cloudCount / count));
    return createBands(toEvenEdges(planet, count), placeLabelsOutside(count), toSteps(1, count, 1).map(() => clouds));
}

/** Draws Uranus: its bands are an app's modules, with Shrub in the middle, its rings round them both, and five moons and a sky of stars behind it. */
export function createUranus(): IDrawing {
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
        createParts: createUranusParts,
        name: { x: 640, y: 600 },
        scenery: {
            circles: layers.flatMap(({ circles }) => circles),
            lines: [...layers.flatMap(({ lines }) => lines), ...createBackRings(planet)],
            stars: []
        },
        sky: createSky({ ...planet.center, height: 236, share: 0.03, width: 290 })
    };
}
