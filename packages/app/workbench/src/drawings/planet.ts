import { ILabel, ILine, IPart, IPoint } from "../models/drawing";
import { IPlace, IPlanet, IRingedPlanet, IRipple, Bend, LineStyle } from "../models/planet";

import { toRadians, toSteps } from "./numbers";
import { toPointAround, turnPoint } from "./shapes";

/** Defines which of a planet's six belts one module has. */
interface IShare {
    /** The belts, numbered from the north. */
    readonly belts: ReadonlyArray<number>;
    /** The belt its name is beside. */
    readonly named: number;
}

/** Defines where a place on a planet is in the drawing. */
interface IPlacedPoint extends IPoint {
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
/** The room between a planet, or its rings, and a name. */
const labelGap = 20;
/** How far above and below its middle a name needs that room. */
const labelHeight = 10;
/** How near a planet's rim the rings behind it stop. */
const ringGap = 4;

/** Where a place on a planet is in the drawing. */
export function placePoint({ center, radius, tilt }: IPlanet, { latitude, longitude }: IPlace): IPlacedPoint {
    const up = Math.sin(latitude);
    const across = Math.cos(latitude) * Math.sin(longitude);
    const towards = Math.cos(latitude) * Math.cos(longitude);
    return {
        isFacing: up * Math.sin(tilt) + towards * Math.cos(tilt) > 0,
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

/** The places on a ring round another, for a storm or a crater. `squash` is its height beside its width. */
export function toRing({ latitude, longitude }: IPlace, radius: number, squash: number): ReadonlyArray<IPlace> {
    return toSteps(0, 360, 12).map(toRadians).map(angle => ({
        latitude: latitude + radius * squash * Math.sin(angle),
        longitude: longitude + radius * Math.cos(angle) / Math.max(0.2, Math.cos(latitude))
    }));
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

/** The points of a ring between two angles, in degrees, before the planet is tipped over: from `0` to `180` is the half in front of it. */
function toRingPoints({ center, tilt }: IPlanet, radius: number, from: number, to: number): ReadonlyArray<IPoint> {
    return toSteps(from, to, 3).map(toRadians).map(angle => ({
        x: center.x + radius * Math.cos(angle),
        y: center.y + radius * Math.sin(tilt) * Math.sin(angle)
    }));
}

/** Tips points over with a planet. */
function tipPoints({ center, tip }: IRingedPlanet, points: ReadonlyArray<IPoint>): ReadonlyArray<IPoint> {
    return points.map(point => turnPoint(point, center, tip));
}

/** Tips lines over with a planet. */
export function tipLines(planet: IRingedPlanet, lines: ReadonlyArray<ILine>): ReadonlyArray<ILine> {
    return lines.map(line => ({ ...line, points: tipPoints(planet, line.points) }));
}

/** Draws the rings in front of a planet, over an area that hides it. */
export function createFrontRings(planet: IRingedPlanet): ReadonlyArray<ILine> {
    const { ringEdges, rings } = planet;
    const area = [...toRingPoints(planet, ringEdges.inner, 0, 180), ...[...toRingPoints(planet, ringEdges.outer, 0, 180)].reverse()];
    return tipLines(planet, [
        { isFilled: true, opacity: 1, points: area, width: 0 },
        ...rings.map(({ radius, style }) => ({ ...style, points: toRingPoints(planet, radius, 0, 180) }))
    ]);
}

/** Draws the rings behind a planet: what shows of each on one side of it, then on the other. None may be wide enough to clear the top of the planet. */
export function createBackRings(planet: IRingedPlanet): ReadonlyArray<ILine> {
    const { center, radius: planetRadius, rings } = planet;
    return tipLines(planet, rings.flatMap(({ radius, style }) => {
        const points = toRingPoints(planet, radius, 180, 360).filter(({ x, y }) => Math.hypot(x - center.x, y - center.y) > planetRadius + ringGap);
        return [-1, 1].map(side => ({ ...style, points: points.filter(({ x }) => side * (x - center.x) > 0) }));
    }));
}

/** Where a name goes just outside a planet and its rings: on the left (`-1`) or the right (`1`), as far below the middle of the planet as `level` says. */
export function placeLabelOutside(planet: IRingedPlanet, side: -1 | 1, level: number): ILabel {
    const { center, radius, ringEdges } = planet;
    const circle = toSteps(0, 360, 1).map(angle => toPointAround(center, radius, angle));
    const outline = [...circle, ...tipPoints(planet, toRingPoints(planet, ringEdges.outer, 0, 360))];
    // a name past the top or the bottom of the planet keeps as clear of it as if it were level with it
    const nearest = Math.max(-radius, Math.min(radius, level));
    const reach = Math.max(...outline.filter(({ y }) => Math.abs(y - center.y - nearest) <= labelHeight).map(({ x }) => side * (x - center.x)));
    return { side: side / 2, x: center.x + side * (reach + labelGap), y: center.y + level };
}

/** Shares a planet's six belts out among one to six modules, the nearest to the north first. */
export function shareBelts(belts: ReadonlyArray<IPart>, count: number): ReadonlyArray<IPart> {
    return (shares[count - 1] ?? []).map(share => ({
        label: belts[share.named].label,
        lines: share.belts.flatMap(belt => belts[belt].lines)
    }));
}
