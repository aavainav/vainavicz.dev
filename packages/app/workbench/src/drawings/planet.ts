import { ICircle, ILabel, ILine, IPart, IPoint } from "../models/drawing";
import { IPlace, IPlanet, IRipple, ISurfaceLine, Bend, LineStyle } from "../models/planet";

import { toRadians, toSteps } from "./numbers";
import { toDot } from "./shapes";

/** Defines which of a planet's six belts one module has. */
interface IShare {
    /** The belts, numbered from the north. */
    readonly belts: ReadonlyArray<number>;
    /** The belt its name is beside. */
    readonly named: number;
}

/** Defines where a place on a planet is in the drawing. */
interface IPlacedPoint extends IPoint {
    /** How squarely it faces us: `1` is straight at us, `0` is on the rim, and less than 0 is on the far side. */
    readonly facing: number;
    /** Whether it is on the side facing us. */
    readonly isFacing: boolean;
}

/** How six belts are shared out among one to six modules. */
const shares: ReadonlyArray<ReadonlyArray<IShare>> = [
    [{ belts: [0, 1, 2, 3, 4, 5], named: 1 }],
    [{ belts: [0, 1, 2], named: 1 }, { belts: [3, 4, 5], named: 4 }],
    [{ belts: [0, 1], named: 1 }, { belts: [2, 3], named: 2 }, { belts: [4, 5], named: 5 }],
    [{ belts: [0], named: 0 }, { belts: [1, 2], named: 1 }, { belts: [3, 4], named: 4 }, { belts: [5], named: 5 }],
    [{ belts: [0], named: 0 }, { belts: [1], named: 1 }, { belts: [2, 3], named: 3 }, { belts: [4], named: 4 }, { belts: [5], named: 5 }],
    [0, 1, 2, 3, 4, 5].map(belt => ({ belts: [belt], named: belt }))
];
const edgeStyle: LineStyle = { opacity: 1, width: 1.8 };
const rimStyle: LineStyle = { opacity: 1, width: 2 };
/** How far past a band's edge a point of the rim still counts as on it, so that rounding leaves no gap between two bands. */
const rimTolerance = 1e-6;
/** The room between the rim and a name. */
const labelGap = 20;

/** Where a place on a planet is in the drawing. */
export function placePoint({ center, radius, tilt }: IPlanet, { latitude, longitude }: IPlace): IPlacedPoint {
    const up = Math.sin(latitude);
    const across = Math.cos(latitude) * Math.sin(longitude);
    const towards = Math.cos(latitude) * Math.cos(longitude);
    const facing = up * Math.sin(tilt) + towards * Math.cos(tilt);
    return {
        facing,
        isFacing: facing > 0,
        x: center.x + radius * across,
        y: center.y - radius * up * Math.cos(tilt) + radius * towards * Math.sin(tilt)
    };
}

/** The latitude at a height on the planet's rim: `1` is its top, `0` its middle and `-1` its bottom. */
export function toRimLatitude({ tilt }: IPlanet, height: number): number {
    return Math.asin(height * Math.cos(tilt));
}

/** The piece of the planet's rim between two latitudes, down one side of it: `-1` is the left and `1` the right. */
function toRimLine(planet: IPlanet, top: number, bottom: number, side: -1 | 1): ILine {
    const { center, radius } = planet;
    const angles = toSteps(-90, 90, 0.5).map(toRadians).filter(angle => {
        const latitude = toRimLatitude(planet, -Math.sin(angle));
        return latitude <= top + rimTolerance && latitude >= bottom - rimTolerance;
    });

    return { ...rimStyle, points: angles.map(angle => ({ x: center.x + side * radius * Math.cos(angle), y: center.y + radius * Math.sin(angle) })) };
}

/** Draws a line through places on a planet, leaving out what is on its far side: a line that goes behind and comes back is two. */
export function toPlanetLines(planet: IPlanet, places: ReadonlyArray<IPlace>, { opacity, width }: LineStyle): ReadonlyArray<ILine> {
    const points = places.map(place => placePoint(planet, place));
    const starts = points.flatMap(({ isFacing }, index) => isFacing && !points[index - 1]?.isFacing ? [index] : []);
    return starts
        .map(start => {
            const length = points.slice(start).findIndex(({ isFacing }) => !isFacing);
            return points.slice(start, length < 0 ? points.length : start + length);
        })
        .filter(run => run.length > 1)
        .map(run => ({ opacity, points: run.map(({ x, y }) => ({ x, y })), width }));
}

/** A dot on the side of a planet facing us, smaller the nearer it is to the rim. */
export function toPlanetDot(planet: IPlanet, place: IPlace, radius: number): ICircle {
    const { facing, ...point } = placePoint(planet, place);
    return toDot(point, radius * (1 + facing) / 2, 0.85);
}

/** The places on a ring round another, for a storm or a crater. `squash` is its height beside its width, and `angles`, in degrees, are for only a piece of it: `0` is to its right, and `90` above it. */
export function toRing({ latitude, longitude }: IPlace, radius: number, squash: number, angles: ReadonlyArray<number> = toSteps(0, 360, 12)): ReadonlyArray<IPlace> {
    return angles.map(toRadians).map(angle => ({
        latitude: latitude + radius * squash * Math.sin(angle),
        longitude: longitude + radius * Math.cos(angle) / Math.max(0.2, Math.cos(latitude))
    }));
}

/** The band a latitude is in, between edges that run from the north pole to the south. */
export function findBand(edges: ReadonlyArray<number>, latitude: number): number {
    return edges.slice(1).findIndex(bottom => latitude >= bottom);
}

/** Shares lines on a planet out among its bands, cutting each where it passes from one band to another: the lines in each band. */
export function cutIntoBands(planet: IPlanet, edges: ReadonlyArray<number>, lines: ReadonlyArray<ISurfaceLine>): ReadonlyArray<ReadonlyArray<ILine>> {
    const pieces = lines.flatMap(({ places, style }) => {
        const bands = places.map(({ latitude }) => findBand(edges, latitude));
        const starts = bands.flatMap((band, index) => band === bands[index - 1] ? [] : [index]);
        // a piece runs on to the first place of the next, so that the two meet
        return starts.map((start, index) => ({ band: bands[start], lines: toPlanetLines(planet, places.slice(start, (starts[index + 1] ?? places.length) + 1), style) }));
    });

    return toSteps(0, edges.length - 2, 1).map(index => pieces.filter(({ band }) => band === index).flatMap(piece => piece.lines));
}

/** The latitude part of the way down a band: `0` is its top edge and `1` its bottom one. */
export function toLatitude(edges: ReadonlyArray<number>, band: number, share: number): number {
    return edges[band] + (edges[band + 1] - edges[band]) * share;
}

/** The places along a line that ripples round the side of a planet facing us. `bend` moves it out of the way of something on the planet. */
export function toRipple(latitude: number, { height, shift, waves }: IRipple, bend: Bend = () => 0): ReadonlyArray<IPlace> {
    return toSteps(-115, 115, 3).map(toRadians).map(longitude => ({
        latitude: latitude + height * Math.sin(waves * longitude + shift) + bend(latitude, longitude),
        longitude
    }));
}

/** The latitudes that cut a planet into bands as high as each other in the drawing, from the north pole to the south: one more than there are bands. */
export function toEvenEdges(planet: IPlanet, count: number): ReadonlyArray<number> {
    const between = toSteps(1, count - 1, 1).map(index => toRimLatitude(planet, 1 - 2 * index / count));
    return [Math.PI / 2, ...between, -Math.PI / 2];
}

/** Outlines each band between the latitudes given, which run from the north pole to the south: its top edge, but for the first, then its piece of the rim on the left and on the right. `bend` moves an edge out of the way of something on the planet. */
export function outlineBands(planet: IPlanet, edges: ReadonlyArray<number>, bend: Bend = () => 0): ReadonlyArray<ReadonlyArray<ILine>> {
    return edges.slice(1).map((bottom, index) => {
        const top = edges[index];
        const places = toSteps(-180, 180, 4).map(toRadians).map(longitude => ({ latitude: top + bend(top, longitude), longitude }));
        return [
            ...(index === 0 ? [] : toPlanetLines(planet, places, edgeStyle)),
            toRimLine(planet, top, bottom, -1),
            toRimLine(planet, top, bottom, 1)
        ];
    });
}

/** Where each band's name goes: just outside the planet, level with the band, on the left and on the right in turn. */
export function placeLabels({ center, radius, tilt }: IPlanet, edges: ReadonlyArray<number>): ReadonlyArray<ILabel> {
    // stops short of the top and the bottom, so the first and last names are beside the planet rather than over it
    const heights = edges.map(edge => Math.max(-0.97, Math.min(0.97, Math.sin(edge) / Math.cos(tilt))));
    return heights.slice(1).map((bottom, index) => {
        const height = (heights[index] + bottom) / 2;
        const side = index % 2 === 0 ? -0.5 : 0.5;
        return { side, x: center.x + 2 * side * (radius * Math.sqrt(1 - height * height) + labelGap), y: center.y - radius * height };
    });
}

/** Shares a planet's six belts out among one to six modules, the nearest to the north first. */
export function shareBelts(belts: ReadonlyArray<IPart>, count: number): ReadonlyArray<IPart> {
    return (shares[count - 1] ?? []).map(share => ({
        label: belts[share.named].label,
        lines: share.belts.flatMap(belt => belts[belt].lines),
        shapes: share.belts.flatMap(belt => belts[belt].shapes ?? [])
    }));
}
