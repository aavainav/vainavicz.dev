import { ICircle, ICore, IDrawing, ILabel, ILine, IPart, IPoint, IScenery } from "../models/drawing";

import { toRadians, toRandom, toSteps } from "./numbers";
import { moveTo, toPointAround, turnPoint } from "./shapes";
import { createSky } from "./sky";

/** Defines a planet's rings, which lean to one side and go round behind it. */
interface IRings {
    /** The radius of each, in the planet's radii, from the nearest. */
    readonly radii: ReadonlyArray<number>;
    /** Their height, beside their width. */
    readonly squash: number;
    /** How far they are turned, in degrees. */
    readonly tilt: number;
}

/** Defines a kind of planet. */
interface IKind {
    /** How far it reaches up and down from its middle, with its rings, in its radii. */
    readonly height: number;
    /** Its place in the row, from the sun, among the six kinds. */
    readonly order: number;
    /** Its radius past six planets, beside the other kinds'. */
    readonly radius: number;
    /** Its rings; none for a planet without any. */
    readonly rings?: IRings;
    /** How far it reaches to each side of its middle, with its rings, in its radii. */
    readonly width: number;

    /** Draws its surface, for a radius, with its middle at 0. */
    createSurface: (radius: number) => ReadonlyArray<ILine>;
}

/** Defines a planet in the row. */
interface IPlanetSpot {
    /** What kind it is. */
    readonly kind: IKind;
    /** Its place in the row, from `0`, the nearest to the sun. */
    readonly place: number;
    /** Its radius. */
    readonly radius: number;
    /** How far across its middle is. */
    readonly x: number;
}

/** Defines the waves of a line across a planet. */
interface IWave {
    /** How high they are, in the planet's radii. */
    readonly height: number;
    /** How far along the first one starts, in radians. */
    readonly shift: number;
    /** How many there are: one for about every two. */
    readonly waves: number;
}

/** Defines an oval on a planet, in its radii. */
interface IOval extends IPoint {
    /** Half its height. */
    readonly height: number;
    /** Half its width. */
    readonly width: number;
}

const origin: IPoint = { x: 0, y: 0 };
/** The middle of the sun, which is Shrub. The planets are in a row on a line through it. */
const sun: IPoint = { x: 452, y: 290 };
const sunRadius = 112;
const flareSeed = 5;
const flareCount = 26;
/** Where the row starts, just past the sun. */
const rowStart = sun.x + sunRadius + 14;
/** Where the row ends. */
const rowEnd = 994;
/** Where the row ends past six planets: sooner, as the names grow to the right, towards the list of apps. */
const longRowEnd = 940;
/** The share of the row that is planets past six of them; the rest is the gaps between them. */
const planetShare = 0.8;
/** The radius of each planet, for one to six of them. */
const sizes: ReadonlyArray<ReadonlyArray<number>> = [
    [86],
    [74, 42],
    [58, 32, 38],
    [52, 26, 32, 25],
    [46, 16, 28, 21, 18],
    [46, 13, 28, 19, 16, 22]
];
/** The kinds of planet, in the order they are used: a banded giant, a cratered one, a ringed one, one with seas and land, one of dunes, and an icy one with upright rings. */
const kinds: ReadonlyArray<IKind> = [
    { height: 1, order: 3, radius: 34, width: 1, createSurface: createGiant },
    { height: 1, order: 0, radius: 13, width: 1, createSurface: createCraters },
    { height: 1, order: 4, radius: 19, rings: { radii: [1.42, 1.62, 1.95, 2.1], squash: 0.26, tilt: -16 }, width: 2.02, createSurface: radius => createClouds(radius, 0.01) },
    { height: 1, order: 2, radius: 18, width: 1, createSurface: createLand },
    { height: 1, order: 1, radius: 15, width: 1, createSurface: createDunes },
    { height: 1.62, order: 5, radius: 17, rings: { radii: [1.5, 1.62], squash: 0.2, tilt: 74 }, width: 1, createSurface: radius => createClouds(radius, 0) }
];
const craters: ReadonlyArray<IOval> = [[-0.35, -0.42, 0.2], [0.3, -0.55, 0.12], [0.42, 0.05, 0.23], [-0.5, 0.2, 0.14], [-0.05, 0.46, 0.26], [-0.02, -0.12, 0.1], [0.55, 0.55, 0.11]]
    .map(([x, y, width]) => ({ height: width * 0.9, width, x, y }));
/** The coasts of the planet with seas and land, in its radii. */
const coasts: ReadonlyArray<ReadonlyArray<IPoint>> = [
    [[-0.75, -0.6], [-0.35, -0.72], [-0.05, -0.5], [-0.2, -0.28], [-0.32, -0.05], [-0.55, -0.12], [-0.78, -0.3]],
    [[-0.3, 0.12], [-0.02, 0.2], [0.05, 0.45], [-0.12, 0.82], [-0.28, 0.6], [-0.36, 0.32]],
    [[0.35, -0.55], [0.72, -0.45], [0.92, -0.05], [0.7, 0.3], [0.5, 0.55], [0.36, 0.25], [0.22, -0.05], [0.2, -0.35]]
].map(coast => coast.map(([x, y]) => ({ x, y })));
/** The furthest a name can be from the row past six planets, which keeps it above the app's name. */
const maxNameDistance = 204;
/** The most there is between the heights of two names past six planets. */
const maxNameStep = 22;

/** Where a line between two points crosses a circle round 0, in order. */
function findCrossings(from: IPoint, to: IPoint, radius: number): ReadonlyArray<IPoint> {
    const x = to.x - from.x;
    const y = to.y - from.y;
    const length = Math.hypot(x, y);
    const nearest = -(from.x * x + from.y * y) / length;
    const half = Math.sqrt(radius ** 2 - (from.x ** 2 + from.y ** 2 - nearest ** 2));
    // a line that misses the circle has no half, which no comparison is true for
    return [nearest - half, nearest + half]
        .filter(along => along > 0 && along < length)
        .map(along => ({ x: from.x + x * along / length, y: from.y + y * along / length }));
}

/** Cuts a line where it crosses a circle round 0, and keeps the pieces on one side of it. */
function clip(points: ReadonlyArray<IPoint>, radius: number, side: "inside" | "outside"): ReadonlyArray<ReadonlyArray<IPoint>> {
    const cut = points.flatMap((point, index) => index === 0 ? [point] : [...findCrossings(points[index - 1], point, radius), point]);
    const isKept = cut.slice(1).map(({ x, y }, index) => (Math.hypot(x + cut[index].x, y + cut[index].y) / 2 < radius) === (side === "inside"));
    return isKept.flatMap((kept, start) => {
        if (!kept || isKept[start - 1]) {
            return [];
        }

        const length = isKept.slice(start).indexOf(false);
        return [cut.slice(start, length < 0 ? cut.length : start + length + 1)];
    });
}

/** Keeps what is on a planet of a line, just inside its edge. */
function toSurface(radius: number, { points, ...style }: ILine): ReadonlyArray<ILine> {
    return clip(points, radius - 0.4, "inside").map(piece => ({ ...style, points: piece }));
}

/** How thick the finer lines of a planet are. */
function toFineWidth(radius: number): number {
    return radius < 17 ? 1 : 1.15;
}

/** Leaves out every other height on a planet too small for them all. */
function toHeights(heights: ReadonlyArray<number>, radius: number, enough: number): ReadonlyArray<number> {
    return radius > enough ? heights : heights.filter((_, index) => index % 2 === 0);
}

/** A line across a planet, at a height in its radii, which sags as it would round a ball seen from a little above. */
function toRow(radius: number, height: number, { height: waveHeight, shift, waves }: IWave = { height: 0, shift: 0, waves: 0 }): ReadonlyArray<IPoint> {
    return toSteps(-12, 12, 1).map(step => ({
        x: radius * step / 12,
        y: radius * (height + 0.16 * Math.sqrt(1 - (step / 12) ** 2) + waveHeight * Math.sin(waves * step / 4 + shift))
    }));
}

/** The points of an oval on a planet, or part of one, from one angle to another. */
function toOval(radius: number, { height, width, x, y }: IOval, from: number, to: number, step: number): ReadonlyArray<IPoint> {
    return toSteps(from, to, step).map(toRadians).map(angle => ({ x: radius * (x + width * Math.cos(angle)), y: radius * (y + height * Math.sin(angle)) }));
}

/** A smooth curve through every point, in order, and back to the first. */
function toCoast(points: ReadonlyArray<IPoint>): ReadonlyArray<IPoint> {
    const closed = [points[0], ...points, points[0], points[0]];
    const curves = points.flatMap((_, index) => {
        const [before, from, to, after] = closed.slice(index, index + 4);
        const blend = (share: number, axis: "x" | "y"): number => 0.5 * (2 * from[axis]
            + (to[axis] - before[axis]) * share
            + (2 * before[axis] - 5 * from[axis] + 4 * to[axis] - after[axis]) * share ** 2
            + (3 * from[axis] - before[axis] - 3 * to[axis] + after[axis]) * share ** 3);
        return [0, 0.25, 0.5, 0.75].map(share => ({ x: blend(share, "x"), y: blend(share, "y") }));
    });
    return [...curves, points[0]];
}

/** The surface of the banded giant: lines of cloud, every third one bolder, and a storm. */
function createGiant(radius: number): ReadonlyArray<ILine> {
    const storm: IOval = { height: 0.11, width: 0.2, x: 0.36, y: 0.36 };
    const eye: IOval = { ...storm, height: 0.05, width: 0.1 };
    return [
        ...toHeights([-0.78, -0.56, -0.36, -0.12, 0.08, 0.34, 0.56, 0.76], radius, 19).flatMap((height, index) => toSurface(radius, {
            ...(index % 3 === 1 ? { opacity: 0.95, width: 1.5 } : { opacity: 0.65, width: toFineWidth(radius) }),
            points: toRow(radius, height, { height: 0.022, shift: index * 1.7, waves: 4 + index % 3 })
        })),
        { opacity: 0.95, points: toOval(radius, storm, 0, 360, 15), width: 1.4 },
        ...(radius > 24 ? [{ opacity: 0.95, points: toOval(radius, eye, 0, 360, 15), width: toFineWidth(radius) }] : [])
    ];
}

/** The surface of the cratered planet. */
function createCraters(radius: number): ReadonlyArray<ILine> {
    return craters.map(crater => ({ opacity: 0.95, points: toOval(radius, crater, 0, 360, 15), width: toFineWidth(radius) }));
}

/** The surface of a ringed planet: lines of cloud, as wavy as given. */
function createClouds(radius: number, wave: number): ReadonlyArray<ILine> {
    return toHeights([-0.7, -0.4, -0.12, 0.2, 0.5, 0.76], radius, 17).flatMap((height, index) =>
        toSurface(radius, { opacity: 0.7, points: toRow(radius, height, { height: wave, shift: index, waves: 3 }), width: toFineWidth(radius) }));
}

/** The surface of the planet with seas and land: its coasts, and three strokes on the land to the right if there is room. */
function createLand(radius: number): ReadonlyArray<ILine> {
    const strokes = radius > 16 ? [-0.4, -0.15, 0.1] : [];
    return [
        ...coasts.flatMap(coast => toSurface(radius, { opacity: 1, points: toCoast(coast).map(({ x, y }) => ({ x: radius * x, y: radius * y })), width: 1.3 })),
        ...strokes.map(height => ({ opacity: 0.5, points: [{ x: radius * 0.3, y: radius * height }, { x: radius * 0.66, y: radius * (height - 0.1) }], width: 0.9 }))
    ];
}

/** The surface of the planet of dunes, every other line of them bolder. */
function createDunes(radius: number): ReadonlyArray<ILine> {
    return toHeights([-0.7, -0.45, -0.2, 0.05, 0.3, 0.55, 0.78], radius, 15).flatMap((height, index) => toSurface(radius, {
        ...(index % 2 === 1 ? { opacity: 0.95, width: 1.4 } : { opacity: 0.6, width: toFineWidth(radius) }),
        points: toRow(radius, height).map(({ x, y }, step) => ({ x, y: y - radius * 0.07 * Math.abs(Math.sin(step * 0.55 + index)) }))
    }));
}

/** The shade inside a planet's lower right edge; none on a small one. */
function createShade(radius: number): ReadonlyArray<ILine> {
    return (radius > 15 ? [0, 1, 2] : []).map(index => ({
        opacity: 0.55 - 0.14 * index,
        points: toSteps(8 + index * 12, 82 - index * 12, 2).map(angle => toPointAround(origin, radius - 2.4 - 2.6 * index, angle)),
        width: 0.9
    }));
}

/** A planet's rings: the far half of each, where the planet doesn't hide it, and the near half, with a little room round it. */
function createRings(radius: number, { radii, squash, tilt }: IRings): ReadonlyArray<ILine> {
    return radii.flatMap((reach, index) => {
        // `outset` is how far outside the ring it runs
        const toHalf = (from: number, outset: number): ReadonlyArray<IPoint> =>
            toOval(1, { ...origin, height: radius * reach * squash + outset, width: radius * reach + outset }, from, from + 180, 6).map(point => turnPoint(point, origin, tilt));
        const width = index === 0 || index === radii.length - 1 ? 1.5 : 1;
        // less room on a planet so small that it would hide the other rings
        const room = Math.min(1.75, radius * 0.08);
        return [
            ...clip(toHalf(180, 0), radius + 1.5, "outside").map(points => ({ opacity: 0.8, points, width })),
            { isFilled: true, opacity: 1, points: [...toHalf(0, room), ...[...toHalf(0, -room)].reverse()], width: 0 },
            { opacity: 1, points: toHalf(0, 0), width }
        ];
    });
}

/** Draws a planet, which hides the line the row is on. */
function createPlanet({ kind: { createSurface, rings }, radius, x }: IPlanetSpot): ReadonlyArray<ICircle | ILine> {
    // its edge is finer on a planet smaller than any of the first six
    const disc: ICircle = { ...origin, isFilled: true, opacity: 1, radius, width: Math.min(1.9, 0.6 + radius * 0.1) };
    return [disc, ...createSurface(radius), ...createShade(radius), ...(rings ? createRings(radius, rings) : [])].map(shape => moveTo(shape, { x, y: sun.y }));
}

/** Puts the planets in a row, in the order of their kinds from the sun, and gives them in the order of their modules. Past six, each six more go after the ones before, and all of them shrink to fit. */
function placePlanets(count: number): ReadonlyArray<IPlanetSpot> {
    const planets = toSteps(0, count - 1, 1).map(index => ({ kind: kinds[index % kinds.length], lap: Math.floor(index / kinds.length) }));
    const end = count > kinds.length ? longRowEnd : rowEnd;
    const scale = planetShare * (end - rowStart) / planets.reduce((sum, { kind }) => sum + 2 * kind.radius * kind.width, 0);
    const radii = sizes[count - 1] ?? planets.map(({ kind }) => kind.radius * scale);
    const halves = planets.map(({ kind }, index) => radii[index] * kind.width);
    const gap = (end - rowStart - 2 * halves.reduce((sum, half) => sum + half, 0)) / count;

    return planets.map(({ kind, lap }, index) => {
        const before = halves.filter((_, other) => planets[other].lap < lap || (planets[other].lap === lap && planets[other].kind.order < kind.order));
        const x = rowStart + gap * (0.7 + before.length) + 2 * before.reduce((sum, half) => sum + half, 0) + halves[index];
        return { kind, place: before.length, radius: radii[index], x };
    });
}

/** Where a planet's name goes for up to six planets: over it and under it by turns. */
function placeLabel({ place, radius, x }: IPlanetSpot, spots: ReadonlyArray<IPlanetSpot>): ILabel {
    const reach = spots.length > 3 ? Math.max(...spots.map(spot => spot.radius)) : radius;
    // two of them further out, clear of the names beside them
    const distance = reach + 26 + (spots.length > 4 && (place === 2 || place === 3) ? 22 : 0);
    return { side: 0, x, y: sun.y + (place % 2 === 0 ? -distance : distance) };
}

/** Draws a planet and its name past six planets. The name is a flag, on a pole over the planet or under it by turns: the nearer the sun, the longer the pole, so that each name is clear of the poles after it. */
function createFlagged(spot: IPlanetSpot, spots: ReadonlyArray<IPlanetSpot>): IPart {
    const { kind, place, radius, x } = spot;
    const side = place % 2 === 0 ? -1 : 1;
    const nearest = Math.max(...spots.map(other => other.radius * other.kind.height)) + 18;
    const step = Math.min(maxNameStep, (maxNameDistance - nearest) / (Math.ceil(spots.length / 2) - 1));
    const distance = nearest + step * Math.floor((spots.length - 1 - place) / 2);
    return {
        label: { side: 0.5, x, y: sun.y + side * distance },
        lines: [{ opacity: 0.75, points: [{ x, y: sun.y + side * (radius * kind.height + 4) }, { x, y: sun.y + side * (distance + 6) }], width: 1 }],
        shapes: createPlanet(spot)
    };
}

/** The sun's two edges, the flares between them and Shrub, and its rays, with none towards the planets; and the line the planets are on. */
function createScenery(): IScenery {
    const flares = toSteps(0, flareCount - 1, 1).map(index => {
        const radius = 64 + 36 * toRandom(flareSeed, index * 3);
        const start = 360 * toRandom(flareSeed, index * 3 + 1);
        const length = 18 + 34 * toRandom(flareSeed, index * 3 + 2);
        return { opacity: 0.5, points: toSteps(start, start + length, 4).map(angle => toPointAround(sun, radius, angle)), width: 1.1 };
    });
    const rays = toSteps(30, 330, 10).map(angle => {
        const isLong = angle % 30 === 0;
        return { opacity: isLong ? 0.8 : 0.45, points: [toPointAround(sun, sunRadius + 8, angle), toPointAround(sun, sunRadius + (isLong ? 26 : 17), angle)], width: 1.4 };
    });
    const dashes = toSteps(sun.x + sunRadius + 6, 998, 8).map(x => ({ opacity: 0.5, points: [{ x, y: sun.y }, { x: x + 2, y: sun.y }], width: 1 }));
    return {
        circles: [
            { ...sun, isFilled: false, opacity: 1, radius: sunRadius, width: 1.9 },
            { ...sun, isFilled: false, opacity: 0.4, radius: sunRadius - 7, width: 1 }
        ],
        lines: [...flares, ...rays, ...dashes],
        stars: []
    };
}

/** Shrub, in the middle of the sun. */
function createCore(): ICore {
    return {
        disc: { ...sun, isFilled: true, opacity: 1, radius: 46, width: 1.6 },
        halo: [{ ...sun, isFilled: true, opacity: 1, radius: 53, width: 0 }]
    };
}

/** Draws a planet for each module, side by side on one line so that their sizes can be compared. The six kinds are used in turn. */
export function createSizeLineUpParts(count: number): ReadonlyArray<IPart> {
    const spots = placePlanets(count);
    return spots.map(spot => count > kinds.length ? createFlagged(spot, spots) : { label: placeLabel(spot, spots), lines: [], shapes: createPlanet(spot) });
}

/** Draws a size line-up: its planets are an app's modules, in a row beside the sun, which is Shrub, over a sky of stars. */
export function createSizeLineUp(): IDrawing {
    return {
        core: createCore(),
        createParts: createSizeLineUpParts,
        name: { x: 770, y: 518 },
        scenery: createScenery(),
        sky: createSky({ height: 200, share: 0.04, width: 340, x: 640, y: 286 })
    };
}
