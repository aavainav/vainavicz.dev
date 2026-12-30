import { ICore, IDrawing, ILine, IPart } from "../models/drawing";
import { IPlace, IPlanet, Bend, LineStyle } from "../models/planet";

import { createMoon } from "./moon";
import { toRadians, toSteps } from "./numbers";
import { outlineBands, placeLabels, shareBelts, toEvenEdges, toPlanetLines, toRing } from "./planet";
import { createSky } from "./sky";

/** Defines a line of cloud. */
interface ICloud {
    /** The latitude that says which band it belongs to, in radians. */
    readonly latitude: number;
    /** The places it runs through. */
    readonly places: ReadonlyArray<IPlace>;
    /** How it is drawn. */
    readonly style: LineStyle;
}

/** Defines the ripple of a line of cloud. */
interface IRipple {
    /** How far it rises and falls, in radians. */
    readonly height: number;
    /** How far along it starts, in radians. */
    readonly shift: number;
    /** How many times it rises and falls in a turn of the planet. */
    readonly waves: number;
}

const planet: IPlanet = { center: { x: 640, y: 286 }, radius: 200, tilt: toRadians(9) };
/** The edges of Jupiter's own six belts, from the north pole to the south. */
const beltEdges = [90, 46, 24, 3, -17, -44, -90].map(toRadians);
/** The belt whose lower edge the hooks of cloud rise from. */
const hookBelt = 2;
/** How high the hooks rise, as a share of that belt. */
const hookHeight = 0.34;
/** How high the smaller hook inside each one rises, beside it. */
const smallHook = 0.59;
/** The most of a band the hooks may fill, which leaves room for its other clouds. */
const maxHookHeight = 0.6;
/** The middle of the great storm. */
const storm: IPlace = { latitude: toRadians(-28), longitude: toRadians(36) };
/** About how many lines of cloud the planet has past six modules, shared out among its bands. */
const cloudCount = 33;
/** The latitudes the first and last bands' clouds keep within, as the poles have none. */
const cloudLimits = { bottom: toRadians(-76), top: toRadians(78) };
/** The ripple past six modules, by which of Jupiter's own belts a line would be in. */
const ripples = [
    { height: 0.014, waves: 11 },
    { height: 0.017, waves: 11 },
    { height: 0.007, waves: 7 },
    { height: 0.02, waves: 10 },
    { height: 0.01, waves: 9 },
    { height: 0.015, waves: 10 }
];

const core: ICore = {
    disc: { ...planet.center, isFilled: true, opacity: 1, radius: 46, width: 1.8 },
    halo: [
        { ...planet.center, isFilled: true, opacity: 1, radius: 53, width: 0 },
        { ...planet.center, isFilled: false, opacity: 0.45, radius: 53, width: 1 }
    ]
};
const moons = [
    { craters: [{ radius: 0.26, x: -0.3, y: -0.2 }, { radius: 0.2, x: 0.3, y: 0.25 }, { radius: 0.14, x: 0.1, y: -0.5 }], radius: 13, x: 400, y: 122 },
    { craters: [{ radius: 0.22, x: -0.35, y: -0.25 }, { radius: 0.26, x: 0.3, y: 0.15 }], radius: 10, x: 916, y: 240 },
    { craters: [{ radius: 0.3, x: -0.2, y: 0 }], radius: 9, x: 884, y: 462 },
    { craters: [], radius: 7, x: 352, y: 314 }
];

/** The latitude part of the way down a band: `0` is its top edge and `1` its bottom one. */
function toLatitude(edges: ReadonlyArray<number>, band: number, share: number): number {
    return edges[band] + (edges[band + 1] - edges[band]) * share;
}

/** The band a latitude is in. */
function findBand(edges: ReadonlyArray<number>, latitude: number): number {
    return edges.slice(1).findIndex(bottom => latitude >= bottom);
}

/** How far a line is pushed aside as it passes the storm: north if it is above the middle of the storm, and south if not. */
function bendRoundStorm(latitude: number, longitude: number): number {
    const across = (longitude - storm.longitude) / 0.3;
    const down = (latitude - storm.latitude) / 0.17;
    return (latitude > storm.latitude ? 0.105 : -0.105) * Math.exp(-across * across - down * down);
}

/** A line of cloud round the planet. */
function createCloud(latitude: number, { height, shift, waves }: IRipple, style: LineStyle, bend: Bend = () => 0): ICloud {
    const places = toSteps(-115, 115, 3).map(toRadians).map(longitude => ({
        latitude: latitude + height * Math.sin(waves * longitude + shift) + bend(latitude, longitude),
        longitude
    }));

    return { latitude, places, style };
}

/** The clouds of Jupiter's own six belts. */
function createBeltClouds(): ReadonlyArray<ICloud> {
    const toBelt = (belt: number, share: number): number => toLatitude(beltEdges, belt, share);
    return [
        ...[[0.42, 0.012, 9], [0.6, 0.016, 11], [0.78, 0.018, 12], [0.9, 0.012, 13]].map(([share, height, waves]) =>
            createCloud(toBelt(0, share), { height, shift: share * 9, waves }, { opacity: 0.65, width: 1.1 })),
        ...toSteps(0, 5, 1).map(index =>
            createCloud(toBelt(1, (index + 1) / 7), { height: 0.014 + 0.006 * (index % 2), shift: index * 1.3, waves: 10 + index % 3 },
                index === 2 ? { opacity: 0.95, width: 1.5 } : { opacity: 0.6, width: 1.05 })),
        ...toSteps(0, 4, 1).map(index =>
            createCloud(toBelt(2, (index + 1) / 8), { height: 0.007, shift: index * 0.9, waves: 7 }, { opacity: 0.55, width: 1 })),
        ...toSteps(0, 5, 1).map(index =>
            createCloud(toBelt(3, (index + 1) / 7), { height: 0.02 * Math.sin(Math.PI * (index + 1) / 7) + 0.006, shift: index * 2.1, waves: 8 + index },
                index === 3 ? { opacity: 0.95, width: 1.6 } : { opacity: 0.62, width: 1.05 })),
        ...toSteps(0, 7, 1).map(index =>
            createCloud(toBelt(4, (index + 0.6) / 8), { height: 0.01, shift: index * 1.4, waves: 9 },
                index === 1 || index === 6 ? { opacity: 0.9, width: 1.5 } : { opacity: 0.6, width: 1.05 }, bendRoundStorm)),
        ...[[0.36, 0.014], [0.5, 0.018], [0.64, 0.016], [0.8, 0.012]].map(([share, height]) =>
            createCloud(toBelt(5, share), { height, shift: share * 11, waves: 10 }, { opacity: 0.62, width: 1.05 }))
    ];
}

/** The hooks of cloud that rise from the lower edge of a band, `height` being the share of the band they fill. */
function createHooks(edges: ReadonlyArray<number>, band: number, height: number): ReadonlyArray<ICloud> {
    const toHook = (rise: number, style: LineStyle, toLongitude: (along: number) => number): ICloud => ({
        latitude: toLatitude(edges, band, 0.5),
        places: toSteps(0, 12, 1).map(step => step / 12).map(along => ({
            latitude: toLatitude(edges, band, 0.98 - rise * Math.sin(Math.PI * along)),
            longitude: toRadians(toLongitude(along))
        })),
        style
    });

    return toSteps(-96, 96, 16).flatMap(start => [
        toHook(height, { opacity: 0.9, width: 1.3 }, along => start + 15 * along + 4 * along * along),
        toHook(height * smallHook, { opacity: 0.55, width: 1 }, along => start + 3 + 8 * along)
    ]);
}

/** The storm, and the small ovals in the north and the south. They are in the same place however many modules there are. */
function createStorms(): ReadonlyArray<ICloud> {
    const toOval = (place: IPlace, radius: number, squash: number, style: LineStyle): ICloud => ({ latitude: place.latitude, places: toRing(place, radius, squash), style });
    return [
        ...toSteps(-80, 80, 20).map(longitude =>
            toOval({ latitude: toRadians(58), longitude: toRadians(longitude + 6) }, 0.055, 0.7, { opacity: 0.8, width: 1.1 })),
        toOval(storm, 0.215, 0.46, { opacity: 1, width: 2 }),
        toOval(storm, 0.165, 0.46, { opacity: 0.7, width: 1.1 }),
        toOval(storm, 0.115, 0.46, { opacity: 0.7, width: 1.1 }),
        toOval(storm, 0.06, 0.46, { opacity: 0.9, width: 1.2 }),
        ...toSteps(-74, 74, 19).map(longitude =>
            toOval({ latitude: toRadians(-50.5), longitude: toRadians(longitude - 7) }, 0.048, 0.75, { opacity: 0.95, width: 1.4 }))
    ];
}

/** The clouds of bands that aren't Jupiter's own: a few lines each, evenly spaced, and the hooks in the band nearest to where they were. */
function createBandClouds(edges: ReadonlyArray<number>): ReadonlyArray<ICloud> {
    const count = edges.length - 1;
    const lineCount = Math.max(2, Math.round(cloudCount / count));
    const hooked = findBand(edges, toLatitude(beltEdges, hookBelt, 0.8));
    const hookRise = hookHeight * (beltEdges[hookBelt] - beltEdges[hookBelt + 1]) / (edges[hooked] - edges[hooked + 1]);
    const hooks = Math.min(maxHookHeight, hookRise);

    const clouds = toSteps(0, count - 1, 1).flatMap(band => {
        const top = Math.min(cloudLimits.top, edges[band]);
        const bottom = Math.max(cloudLimits.bottom, edges[band + 1]);
        // the hooks have the bottom of their band to themselves
        const gap = (top - bottom) * (band === hooked ? 1 - hooks : 1) / (lineCount + 1);
        return toSteps(0, lineCount - 1, 1).map(index => {
            const latitude = top - gap * (index + 1);
            const { height, waves } = ripples[findBand(beltEdges, latitude)];
            const isBold = lineCount > 2 && index === Math.floor(lineCount / 2);
            return createCloud(latitude, { height: Math.min(height, gap * 0.3), shift: (band * 5 + index) * 1.3, waves },
                isBold ? { opacity: 0.92, width: 1.5 } : { opacity: 0.6, width: 1.05 }, bendRoundStorm);
        });
    });

    return [...clouds, ...createHooks(edges, hooked, hooks)];
}

/** Puts each cloud in the band it belongs to, after the band's outline. */
function createBands(edges: ReadonlyArray<number>, outlines: ReadonlyArray<ReadonlyArray<ILine>>, clouds: ReadonlyArray<ICloud>): ReadonlyArray<IPart> {
    const labels = placeLabels(planet, edges);
    return outlines.map((outline, band) => ({
        label: labels[band],
        lines: [...outline, ...clouds.filter(({ latitude }) => findBand(edges, latitude) === band).flatMap(({ places, style }) => toPlanetLines(planet, places, style))]
    }));
}

/** Draws Jupiter with a part for each module, from the north to the south. Up to six share out its own six belts; past six, each has a band of its own, all as high as each other. */
export function createJupiterParts(count: number): ReadonlyArray<IPart> {
    if (count < beltEdges.length) {
        const clouds = [...createBeltClouds(), ...createHooks(beltEdges, hookBelt, hookHeight), ...createStorms()];
        return shareBelts(createBands(beltEdges, outlineBands(planet, beltEdges), clouds), count);
    }

    const edges = toEvenEdges(planet, count);
    return createBands(edges, outlineBands(planet, edges, bendRoundStorm), [...createBandClouds(edges), ...createStorms()]);
}

/** Draws Jupiter: its bands are an app's modules, with Shrub in the middle, and its four largest moons and a sky of stars behind it. */
export function createJupiter(): IDrawing {
    const layers = moons.map(createMoon);
    return {
        core,
        createParts: createJupiterParts,
        name: { x: 640, y: 600 },
        scenery: {
            circles: layers.flatMap(({ circles }) => circles),
            lines: layers.flatMap(({ lines }) => lines),
            stars: layers.flatMap(({ stars }) => stars)
        },
        sky: createSky({ ...planet.center, height: 226, share: 0.02, width: 232 })
    };
}
