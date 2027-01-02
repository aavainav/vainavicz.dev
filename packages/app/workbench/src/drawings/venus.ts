import { IDrawing, IPart } from "../models/drawing";
import { IPlanet, ISurfaceLine, LineStyle } from "../models/planet";

import { toRadians, toSteps } from "./numbers";
import { cutIntoBands, outlineBands, placeLabels, shareBelts, toEvenEdges } from "./planet";
import { createSmallSun } from "./small-sun";
import { createSky } from "./sky";

const planet: IPlanet = { center: { x: 640, y: 286 }, radius: 194, tilt: toRadians(6) };
/** The edges of Venus's own six belts, from the north pole to the south. */
const beltEdges = [90, 52, 28, 2, -24, -50, -90].map(toRadians);
/** How many chevrons of cloud each half of the planet has. */
const chevronCount = 17;
/** How many lines of cloud run along the equator. */
const equatorCount = 5;

/** A line of cloud round the side of the planet facing us, at the latitude given for each longitude. */
function createCloud(style: LineStyle, toLatitude: (longitude: number) => number): ISurfaceLine {
    return { places: toSteps(-110, 110, 3).map(toRadians).map(longitude => ({ latitude: toLatitude(longitude), longitude })), style };
}

/** The chevrons: lines that bend away from the equator on both sides of the planet, the same in the north and the south. The nearer a pole, the less they bend. */
function createChevrons(): ReadonlyArray<ISurfaceLine> {
    return toSteps(0, chevronCount - 1, 1).flatMap(index => {
        const share = (index + 0.5) / chevronCount;
        const bend = 0.17 * (1 - 0.75 * share) * (share < 0.8 ? 1 : 0.4);
        const style = index % 5 === 2 ? { opacity: 1, width: 1.7 } : { opacity: 0.62, width: 1.1 };
        return [1, -1].map(half => createCloud(style, longitude => {
            const latitude = toRadians(4 + 74 * share) + bend * Math.abs(longitude) ** 1.25 - 0.05 * (1 - share);
            return half * latitude + 0.018 * Math.sin(7 * longitude + 1.3 * index) * Math.cos(0.7 * longitude);
        }));
    });
}

/** The lines along the equator, which spread apart towards both sides of the planet. */
function createEquator(): ReadonlyArray<ISurfaceLine> {
    return toSteps(0, equatorCount - 1, 1).map(index =>
        createCloud(index === 2 ? { opacity: 0.95, width: 1.6 } : { opacity: 0.55, width: 1.05 }, longitude =>
            toRadians(-5 + 2.6 * index)
                + 0.02 * Math.sin(4 * longitude + 0.8 * index) * Math.cos(0.6 * longitude)
                + 0.045 * (index - 1.4) * Math.abs(longitude) ** 1.2));
}

/** Cuts the planet into bands at the latitudes given. The clouds are the same whatever the bands: each has the pieces of them that cross it. */
function createBands(edges: ReadonlyArray<number>): ReadonlyArray<IPart> {
    const labels = placeLabels(planet, edges);
    const clouds = cutIntoBands(planet, edges, [...createChevrons(), ...createEquator()]);
    return outlineBands(planet, edges).map((outline, band) => ({ label: labels[band], lines: [...outline, ...clouds[band]] }));
}

/** Draws Venus with a part for each module, from the north to the south. Up to six share out its own six belts; past six, each has a band of its own, all as high as each other. */
export function createVenusParts(count: number): ReadonlyArray<IPart> {
    return count < beltEdges.length ? shareBelts(createBands(beltEdges), count) : createBands(toEvenEdges(planet, count));
}

/** Draws Venus: its bands are an app's modules, with Shrub in the middle, thick cloud across them all, and a small sun and a sky of stars behind it, as it has no moons. */
export function createVenus(): IDrawing {
    return {
        core: {
            disc: { ...planet.center, isFilled: true, opacity: 1, radius: 46, width: 1.8 },
            halo: [
                { ...planet.center, isFilled: true, opacity: 1, radius: 53, width: 0 },
                { ...planet.center, isFilled: false, opacity: 0.45, radius: 53, width: 1 }
            ]
        },
        createParts: createVenusParts,
        name: { x: 640, y: 600 },
        scenery: createSmallSun({ x: 896, y: 122 }),
        sky: createSky({ ...planet.center, height: 220, share: 0.02, width: 226 })
    };
}
