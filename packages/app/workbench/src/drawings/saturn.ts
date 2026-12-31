import { IDrawing, ILabel, ILine, IPart, IPoint } from "../models/drawing";
import { IPlace, IPlanet, LineStyle } from "../models/planet";

import { createMoon } from "./moon";
import { toRadians, toSteps } from "./numbers";
import { outlineBands, shareBelts, toLatitude, toPlanetLines, toRimLatitude, toRipple } from "./planet";
import { toPointAround, turnPoint } from "./shapes";
import { createSky } from "./sky";

/** Defines one of the rings. */
interface IRing {
    /** Its radius. */
    readonly radius: number;
    /** How it is drawn. */
    readonly style: LineStyle;
}

/** Defines the heights on the planet's rim that the rings hide the planet between, where `1` is its top and `-1` its bottom. */
interface IHidden {
    /** The lower one. */
    readonly bottom: number;
    /** The higher one. */
    readonly top: number;
}

const planet: IPlanet = { center: { x: 640, y: 286 }, radius: 128, tilt: toRadians(17) };
/** How far the planet is tipped over, rings and all, in degrees: its right side is the higher one. */
const tip = -12;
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
/** The rings: a broad band of them, the dark gap, a narrower band, and one alone. */
const rings: ReadonlyArray<IRing> = [...toSteps(0, 10, 1).map(index => 158 + 4.6 * index), ...toSteps(0, 7, 1).map(index => 216 + 4.6 * index), 266]
    .map((radius, index) => ({ radius, style: [0, 3, 7, 10, 11, 15, 18].includes(index) ? { opacity: 0.9, width: 1.6 } : { opacity: 0.45, width: 1 } }));
/** The radii the rings lie between, which hide what is behind them. */
const ringEdges = { inner: 155, outer: 269 };
/** How near the planet's rim the rings behind it stop. */
const rimGap = 4;
/** About what the rings in front hide of the planet: more of it in the middle, and lower down at its sides. */
const hidden: IHidden = { bottom: -0.46, top: -0.13 };
/** How far above and below the planet's middle the first and last names are, past six modules. */
const labelReach = 130;
/** How much higher the names on the right are, and lower those on the left, as the planet is tipped over. */
const labelShift = 14;
/** The room between the outline of the planet and its rings and a name. */
const labelGap = 20;
/** How far above and below its middle a name needs that room. */
const labelHeight = 10;

const moons = [
    { craters: [{ radius: 0.26, x: -0.3, y: -0.2 }, { radius: 0.2, x: 0.3, y: 0.25 }, { radius: 0.14, x: 0.1, y: -0.5 }], radius: 14, x: 404, y: 112 },
    { craters: [{ radius: 0.3, x: -0.2, y: 0 }], radius: 8, x: 812, y: 92 },
    { craters: [{ radius: 0.22, x: -0.35, y: -0.25 }, { radius: 0.26, x: 0.3, y: 0.15 }], radius: 10, x: 884, y: 436 },
    { craters: [], radius: 7, x: 470, y: 476 },
    { craters: [], radius: 5, x: 918, y: 128 }
];

/** Tips points over with the planet. */
function tipOver(points: ReadonlyArray<IPoint>): ReadonlyArray<IPoint> {
    return points.map(point => turnPoint(point, planet.center, tip));
}

/** The points of a ring between two angles, in degrees, before it is tipped over: from `0` to `180` is the half in front of the planet. */
function toRingPoints(radius: number, from: number, to: number): ReadonlyArray<IPoint> {
    return toSteps(from, to, 3).map(toRadians).map(angle => ({
        x: planet.center.x + radius * Math.cos(angle),
        y: planet.center.y + radius * Math.sin(planet.tilt) * Math.sin(angle)
    }));
}

/** The rings in front of the planet, over an area that hides it. */
function createFrontRings(): ReadonlyArray<ILine> {
    const area = [...toRingPoints(ringEdges.inner, 0, 180), ...[...toRingPoints(ringEdges.outer, 0, 180)].reverse()];
    return [
        { isFilled: true, opacity: 1, points: tipOver(area), width: 0 },
        ...rings.map(({ radius, style }) => ({ ...style, points: tipOver(toRingPoints(radius, 0, 180)) }))
    ];
}

/** The rings behind the planet: what shows of each on its left, then on its right, as none is wide enough to clear the top of it. */
function createBackRings(): ReadonlyArray<ILine> {
    return rings.flatMap(({ radius, style }) => {
        const points = toRingPoints(radius, 180, 360).filter(({ x, y }) => Math.hypot(x - planet.center.x, y - planet.center.y) > planet.radius + rimGap);
        return [-1, 1].map(side => ({ ...style, points: tipOver(points.filter(({ x }) => side * (x - planet.center.x) > 0)) }));
    });
}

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
        return { label: labels[band], lines: lines.map(line => ({ ...line, points: tipOver(line.points) })) };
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
    const { center, radius } = planet;
    const circle = toSteps(0, 360, 1).map(angle => toPointAround(center, radius, angle));
    const outline = [...circle, ...tipOver(toRingPoints(ringEdges.outer, 0, 360))];
    return toSteps(0, count - 1, 1).map(index => {
        const side = index % 2 === 0 ? -1 : 1;
        const level = labelReach * (2 * index / (count - 1) - 1) - side * labelShift;
        // the first and last names are past the top and the bottom of the planet, which they keep as clear of as if they were level with it
        const nearest = Math.max(-radius, Math.min(radius, level));
        const reach = Math.max(...outline.filter(({ y }) => Math.abs(y - center.y - nearest) <= labelHeight).map(({ x }) => side * (x - center.x)));
        return { side: side / 2, x: center.x + side * (reach + labelGap), y: center.y + level };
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
            front: createFrontRings(),
            halo: [
                { ...planet.center, isFilled: true, opacity: 1, radius: 53, width: 0 },
                { ...planet.center, isFilled: false, opacity: 0.45, radius: 53, width: 1 }
            ]
        },
        createParts: createSaturnParts,
        name: { x: 640, y: 600 },
        scenery: {
            circles: layers.flatMap(({ circles }) => circles),
            lines: [...layers.flatMap(({ lines }) => lines), ...createBackRings()],
            stars: []
        },
        sky: createSky({ ...planet.center, height: 236, share: 0.03, width: 290 })
    };
}
