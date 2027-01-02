import { IDrawing, IPart } from "../models/drawing";
import { IPlace, IPlanet, ISurfaceLine, LineStyle } from "../models/planet";

import { coastlines } from "./coastlines";
import { createMoon } from "./moon";
import { toRadians, toSteps } from "./numbers";
import { cutIntoBands, outlineBands, placeLabels, shareBelts, toEvenEdges } from "./planet";
import { createSky } from "./sky";

/** Defines a line of cloud over the sea, in degrees. */
interface ICloud {
    /** The latitude it ripples about. */
    readonly latitude: number;
    /** How far it goes, in longitude. */
    readonly length: number;
    /** The longitude of its middle, from the middle of the side facing us. */
    readonly longitude: number;
}

/** The Earth, seen from over the Atlantic, a little north of the equator. */
const planet: IPlanet = { center: { x: 640, y: 286 }, radius: 196, tilt: toRadians(14) };
/** The longitude down the middle of it, in degrees. */
const middleLongitude = -36;
/** The edges of the Earth's own six belts, from the north pole to the south. */
const beltEdges = [90, 52, 30, 4, -20, -46, -90].map(toRadians);
/** The latitudes, in degrees, of the level lines that mark the land. */
const levels = toSteps(-54, 78, 4);
/** The shortest level line drawn, in degrees of longitude. */
const shortestLevel = 1.5;
/** The longest step along a coast or a cloud, in degrees, so that it changes colour just where it goes from one band to another. */
const longestStep = 1;
const clouds: ReadonlyArray<ICloud> = [
    { latitude: 34, length: 26, longitude: 10 },
    { latitude: 14, length: 30, longitude: -6 },
    { latitude: -32, length: 30, longitude: 4 },
    { latitude: 44, length: 22, longitude: 14 },
    { latitude: -44, length: 34, longitude: -14 }
];
const coastStyle: LineStyle = { opacity: 1, width: 1.5 };
const levelStyle: LineStyle = { opacity: 0.5, width: 1 };
const cloudStyle: LineStyle = { opacity: 0.65, width: 1.2 };
const moon = {
    craters: [{ radius: 0.26, x: -0.35, y: -0.25 }, { radius: 0.22, x: 0.3, y: 0.2 }, { radius: 0.14, x: 0.05, y: -0.55 }, { radius: 0.17, x: -0.2, y: 0.45 }, { radius: 0.1, x: 0.5, y: -0.2 }],
    radius: 17,
    x: 898,
    y: 124
};

/** A place on the Earth, from its latitude and longitude in degrees. */
function toPlace(latitude: number, longitude: number): IPlace {
    return { latitude: toRadians(latitude), longitude: toRadians(longitude - middleLongitude) };
}

/** Adds places along a line, so that no step of it is too long. */
function shortenSteps(places: ReadonlyArray<IPlace>): ReadonlyArray<IPlace> {
    return places.flatMap((place, index) => {
        const last = places[index - 1] ?? place;
        const up = place.latitude - last.latitude;
        const across = place.longitude - last.longitude;
        const count = Math.max(1, Math.ceil(Math.hypot(up, across) / toRadians(longestStep)));
        return toSteps(1, count, 1).map(step => ({ latitude: last.latitude + up * step / count, longitude: last.longitude + across * step / count }));
    });
}

/** The coast of each piece of land. */
function createCoasts(): ReadonlyArray<ISurfaceLine> {
    return coastlines.map(coastline => ({
        places: shortenSteps(toSteps(0, coastline.length - 2, 2).map(index => toPlace(coastline[index] / 100, coastline[index + 1] / 100))),
        style: coastStyle
    }));
}

/** The longitudes where a coastline crosses a latitude, both in degrees, from the west: the land is between the first and the second, the third and the fourth, and so on. */
function findCrossings(coastline: ReadonlyArray<number>, latitude: number): ReadonlyArray<number> {
    const level = latitude * 100;
    return toSteps(0, coastline.length - 4, 2)
        .filter(index => coastline[index] < level !== coastline[index + 2] < level)
        .map(index => {
            const share = (level - coastline[index]) / (coastline[index + 2] - coastline[index]);
            return (coastline[index + 1] + (coastline[index + 3] - coastline[index + 1]) * share) / 100;
        })
        .toSorted((a, b) => a - b);
}

/** The level lines across the land. */
function createLevels(): ReadonlyArray<ISurfaceLine> {
    return levels.flatMap(latitude => coastlines.flatMap(coastline => {
        const crossings = findCrossings(coastline, latitude);
        return toSteps(0, crossings.length - 2, 2)
            .map(index => ({ from: crossings[index], length: crossings[index + 1] - crossings[index] }))
            .filter(({ length }) => length >= shortestLevel)
            .map(({ from, length }) => ({ places: toSteps(0, 20, 1).map(step => toPlace(latitude, from + length * step / 20)), style: levelStyle }));
    }));
}

/** The lines of cloud over the sea. */
function createClouds(): ReadonlyArray<ISurfaceLine> {
    return clouds.map(({ latitude, length, longitude }) => ({
        places: shortenSteps(toSteps(0, 12, 1).map(step => ({
            latitude: toRadians(latitude + 1.6 * Math.sin(step * 0.9)),
            longitude: toRadians(longitude - length / 2 + length * step / 12)
        }))),
        style: cloudStyle
    }));
}

/** Draws each band between the latitudes given, with what is on it of the coasts, the land and the clouds, which are the same wherever the bands are. */
function createBands(edges: ReadonlyArray<number>): ReadonlyArray<IPart> {
    const labels = placeLabels(planet, edges);
    const surface = cutIntoBands(planet, edges, [...createCoasts(), ...createLevels(), ...createClouds()]);
    return outlineBands(planet, edges).map((outline, band) => ({ label: labels[band], lines: [...outline, ...surface[band]] }));
}

/** Draws the Earth with a part for each module, from the north to the south. Up to six share out its own six belts; past six, each has a band of its own, all as high as each other. */
export function createEarthParts(count: number): ReadonlyArray<IPart> {
    return count < beltEdges.length ? shareBelts(createBands(beltEdges), count) : createBands(toEvenEdges(planet, count));
}

/** Draws the Earth: its bands are an app's modules, each with its own stretch of the coasts, with Shrub in the middle, and the Moon and a sky of stars behind it. */
export function createEarth(): IDrawing {
    return {
        core: {
            disc: { ...planet.center, isFilled: true, opacity: 1, radius: 46, width: 1.8 },
            halo: [
                { ...planet.center, isFilled: true, opacity: 1, radius: 53, width: 0 },
                { ...planet.center, isFilled: false, opacity: 0.45, radius: 53, width: 1 }
            ]
        },
        createParts: createEarthParts,
        name: { x: 640, y: 600 },
        scenery: createMoon(moon),
        sky: createSky({ ...planet.center, height: 222, share: 0.02, width: 228 })
    };
}
