import { ICircle, IDrawing, ILabel, ILine, IPart, IPoint, IScenery, IStars } from "../models/drawing";

import { toBell, toRadians, toRandom, toSteps } from "./numbers";
import { toDot, toPointAround } from "./shapes";
import { createSky } from "./sky";

/** Defines a moon of a world. */
interface IWorldMoon {
    /** Where it is round the world, in degrees. */
    readonly angle: number;
    /** Which of the world's paths it is on, from `0`, the nearest. */
    readonly path: number;
}

/** Defines a kind of world. */
interface IKind {
    /** Its moons. */
    readonly moons: ReadonlyArray<IWorldMoon>;
    /** Its radius, before it is scaled. */
    readonly radius: number;
    /** How far its rings reach, in its radii; none for a world with no rings. */
    readonly rings?: number;

    /** Draws its surface, for a radius, with its middle at 0. */
    createSurface: (radius: number) => ReadonlyArray<ICircle | ILine>;
}

/** Defines how large the worlds are drawn, which depends on how many there are. */
interface ISize {
    /** The space between a world, or its rings, and its nearest moon's path. */
    readonly gap: number;
    /** The radius of a moon. */
    readonly moon: number;
    /** The space between one moon's path and the next. */
    readonly path: number;
    /** What a world's radius is multiplied by. */
    readonly scale: number;
}

/** Defines where a world is. */
interface IPlace {
    /** Where it is round Shrub, in degrees. */
    readonly angle: number;
    /** The radius of its orbit. */
    readonly orbit: number;
}

/** Defines a box that something is drawn in. */
interface IBox extends IPoint {
    /** Half its height. */
    readonly height: number;
    /** Half its width. */
    readonly width: number;
}

/** Defines a ring round a world. */
interface IRing {
    /** How strongly it is drawn. */
    readonly opacity: number;
    /** Its radius, in the world's radii. */
    readonly radius: number;
    /** How thick it is. */
    readonly width: number;
}

const center: IPoint = { x: 640, y: 286 };
const name: IPoint = { x: 640, y: 590 };
const coreRadius = 42;
/** The radius of the belt of rock. Every orbit is clear of it, inside or outside, so it is the same for any number of worlds. */
const beltRadius = 168;
/** How far the belt spreads from there, as a bell curve does. */
const beltSpread = 4.4;
const dustSeed = 14;
const dustCount = 460;
const dustSizes = [1.1, 1.5, 2, 2.6];
const dustOpacities = [0.45, 0.65, 0.9];
const rockSeed = 15;
const rockCount = 26;
/** Where the worlds are, for one to six of them, the nearest first. */
const places: ReadonlyArray<ReadonlyArray<IPlace>> = [
    [{ angle: -40, orbit: 218 }],
    [{ angle: 104, orbit: 118 }, { angle: -28, orbit: 218 }],
    [{ angle: 104, orbit: 100 }, { angle: -50, orbit: 150 }, { angle: 42, orbit: 226 }],
    [{ angle: 104, orbit: 88 }, { angle: -46, orbit: 136 }, { angle: 20, orbit: 184 }, { angle: -140, orbit: 230 }],
    [{ angle: 98, orbit: 84 }, { angle: -52, orbit: 116 }, { angle: 34, orbit: 148 }, { angle: -146, orbit: 198 }, { angle: -10, orbit: 234 }],
    [{ angle: 98, orbit: 80 }, { angle: -52, orbit: 111 }, { angle: 40, orbit: 142 }, { angle: -146, orbit: 190 }, { angle: -2, orbit: 214 }, { angle: 122, orbit: 238 }]
];
/** How large the worlds are, for one to six of them. */
const sizes: ReadonlyArray<ISize> = [
    { gap: 10.4, moon: 5, path: 12, scale: 1.7 },
    { gap: 10.4, moon: 4.6, path: 11, scale: 1.5 },
    { gap: 10.4, moon: 3.8, path: 9, scale: 1.25 },
    { gap: 8, moon: 3.1, path: 7.6, scale: 1.05 },
    { gap: 8, moon: 2.7, path: 6.8, scale: 0.92 },
    { gap: 8, moon: 2.5, path: 6.5, scale: 0.84 }
];
const rings: ReadonlyArray<IRing> = [
    { opacity: 0.8, radius: 1.45, width: 1.3 },
    { opacity: 1, radius: 1.65, width: 1.9 },
    { opacity: 0.7, radius: 1.88, width: 1.2 }
];
/** How far the rings are turned, in degrees. */
const ringTilt = -18;
/** The kinds of world, in the order they are used: cratered, striped, ringed, wavy, stormy and icy. */
const kinds: ReadonlyArray<IKind> = [
    { moons: [{ angle: 40, path: 0 }], radius: 13, createSurface: createCraters },
    { moons: [{ angle: 200, path: 0 }, { angle: 70, path: 1 }], radius: 16, createSurface: radius => createBands(radius, -20, [-0.8, -0.45, -0.1, 0.25, 0.6]) },
    { moons: [{ angle: 150, path: 0 }], radius: 14, rings: 1.88, createSurface: radius => createBands(radius, ringTilt, [-0.5, 0.1]) },
    { moons: [{ angle: 320, path: 0 }, { angle: 110, path: 1 }], radius: 15, createSurface: radius => createBands(radius, 24, [-0.7, -0.3, 0.1, 0.5], 0.05) },
    { moons: [{ angle: 20, path: 0 }, { angle: 150, path: 1 }, { angle: 265, path: 2 }], radius: 19, createSurface: createStorm },
    { moons: [{ angle: 70, path: 0 }, { angle: 240, path: 1 }], radius: 16, createSurface: createSpiral }
];
/** Half the size of the space a name is given: enough for fifteen letters or so. */
const nameHeight = 9;
const nameWidth = 55;

/** Turns a point round 0, by degrees. */
function turn({ x, y }: IPoint, degrees: number): IPoint {
    const angle = toRadians(degrees);
    return { x: x * Math.cos(angle) - y * Math.sin(angle), y: x * Math.sin(angle) + y * Math.cos(angle) };
}

/** Moves a shape drawn round 0 to be round a point. */
function moveTo<T extends ICircle | ILine>(shape: T, { x, y }: IPoint): T {
    return "points" in shape
        ? { ...shape, points: shape.points.map(point => ({ x: x + point.x, y: y + point.y })) }
        : { ...shape, x: x + shape.x, y: y + shape.y };
}

/** The points of part of an oval, from one angle to another. */
function toOval(width: number, height: number, from: number, to: number): ReadonlyArray<IPoint> {
    return toSteps(from, to, 6).map(toRadians).map(angle => ({ x: width * Math.cos(angle), y: height * Math.sin(angle) }));
}

/** The surface of a cratered world. */
function createCraters(radius: number): ReadonlyArray<ICircle> {
    return [[-0.35, -0.3, 0.24], [0.3, -0.45, 0.13], [0.38, 0.2, 0.27], [-0.2, 0.45, 0.17], [-0.62, 0.18, 0.1]]
        .map(([x, y, size]) => ({ isFilled: false, opacity: 0.85, radius: radius * size, width: 1.2, x: radius * x, y: radius * y }));
}

/** Lines round a world, tilted by degrees, each at a height in radians from its middle, and as wavy as given. */
function createBands(radius: number, tilt: number, heights: ReadonlyArray<number>, wave: number = 0): ReadonlyArray<ILine> {
    return heights.map(height => ({
        opacity: 0.8,
        points: toSteps(-90, 90, 9).map(toRadians).map(angle => turn({
            x: radius * Math.cos(height) * Math.sin(angle),
            y: radius * (Math.sin(height) + 0.2 * Math.cos(height) * Math.cos(angle) + wave * Math.sin(5 * angle + 9 * height))
        }, tilt)),
        width: 1.2
    }));
}

/** The surface of a stormy world: bands, and a storm of two ovals. */
function createStorm(radius: number): ReadonlyArray<ILine> {
    const storm = [{ opacity: 1, size: 0.34, width: 1.4 }, { opacity: 0.8, size: 0.17, width: 1.1 }].map(({ opacity, size, width }) => ({
        opacity,
        points: toOval(radius * size, radius * size / 2, 0, 360).map(({ x, y }) => turn({ x: x + radius * 0.22, y: y + radius * 0.26 }, -12)),
        width
    }));
    return [...createBands(radius, -12, [-0.65, -0.25, 0.62]), ...storm];
}

/** The surface of an icy world: two arms that wind out from its middle. */
function createSpiral(radius: number): ReadonlyArray<ILine> {
    return [0, 180].map(start => ({
        opacity: 0.7,
        points: toSteps(0, 27, 1).map(step => step * 0.35).map(angle => {
            const reach = radius * (0.18 + 0.055 * angle);
            return { x: reach * Math.cos(angle + toRadians(start)), y: reach * Math.sin(angle + toRadians(start)) };
        }),
        width: 1.2
    }));
}

/** Half of a world's rings: the far half, from 180 to 360 degrees, goes behind it, and the near half in front. */
function createRings(radius: number, from: number, to: number): ReadonlyArray<ILine> {
    return rings.map(ring => ({
        opacity: ring.opacity,
        points: toOval(radius * ring.radius, radius * ring.radius * 0.27, from, to).map(point => turn(point, ringTilt)),
        width: ring.width
    }));
}

/** The side of a world that Shrub lights, at an angle in degrees. */
function createLight(radius: number, angle: number): ILine {
    const edge = toOval(radius, radius, -90, 90);
    const shade = [...toOval(radius * 0.42, radius, -90, 90)].reverse();
    return { isSolid: true, opacity: 0.34, points: [...edge, ...shade].map(point => turn(point, angle)), width: 0 };
}

/** How large the worlds are for a number of them. Past six they shrink, so that all of them together cover as much as six do. */
function toSize(count: number): ISize {
    if (count <= sizes.length) {
        return sizes[count - 1];
    }

    const { gap, moon, path, scale } = sizes[sizes.length - 1];
    const share = Math.sqrt(sizes.length / count);
    return { gap: gap * share, moon: moon * share, path: path * share, scale: scale * share };
}

/** The radius of a world's nearest path for a moon, which is outside any rings. */
function toFirstPath({ radius, rings: reach }: IKind, { gap, scale }: ISize): number {
    // a moon goes closer to rings than to a world
    return reach === undefined ? radius * scale + gap : radius * scale * reach + gap * 0.625;
}

/** How far a world reaches, with its moons' paths. */
function toReach(kind: IKind, size: ISize): number {
    return toFirstPath(kind, size) + size.path * Math.max(...kind.moons.map(({ path }) => path));
}

/** Where a world's name goes: under it, or over it in the top half of the drawing. */
function placeLabel({ x, y }: IPoint, reach: number): ILabel {
    return { side: 0, x, y: y + (reach + 16) * (y > center.y - 20 ? 1 : -1) };
}

/** How far apart two boxes are, across or down, whichever is more; less than 0 if they overlap. */
function toDistance(first: IBox, second: IBox): number {
    return Math.max(Math.abs(first.x - second.x) - first.width - second.width, Math.abs(first.y - second.y) - first.height - second.height);
}

/** The boxes that a world and its name are in. */
function toBoxes({ angle, orbit }: IPlace, reach: number): ReadonlyArray<IBox> {
    const middle = toPointAround(center, orbit, angle);
    const { x, y } = placeLabel(middle, reach);
    return [{ ...middle, height: reach, width: reach }, { height: nameHeight, width: nameWidth, x, y }];
}

/** The radius of each orbit past six: half of them inside the belt and half outside, evenly spaced on each side, as far in and out as with six. */
function toOrbits(count: number): ReadonlyArray<number> {
    const inside = Math.ceil(count / 2);
    const outside = count - inside;
    return [
        ...toSteps(0, inside - 1, 1).map(index => 80 + 66 * index / (inside - 1)),
        ...toSteps(0, outside - 1, 1).map(index => 190 + 48 * index / (outside - 1))
    ];
}

/** Places more than six worlds, the nearest first, each where it and its name are furthest from everything placed before. */
function placeWorlds(count: number): ReadonlyArray<IPlace> {
    const size = toSize(count);
    // Shrub and its rays, the app's name, and the top edge of the drawing
    const blocked: ReadonlyArray<IBox> = [{ ...center, height: 58, width: 58 }, { ...name, height: 22, width: 90 }, { height: 12, width: 640, x: 640, y: 0 }];

    return toOrbits(count).reduce<ReadonlyArray<IPlace>>((placed, orbit, index) => {
        const taken = [...blocked, ...placed.flatMap((place, other) => toBoxes(place, toReach(kinds[other % kinds.length], size)))];
        const choices = toSteps(0, 355, 5).map(angle => {
            const place: IPlace = { angle, orbit };
            const boxes = toBoxes(place, toReach(kinds[index % kinds.length], size));
            return { place, room: Math.min(...boxes.flatMap(box => taken.map(other => toDistance(box, other)))) };
        });
        return [...placed, choices.reduce((best, choice) => choice.room > best.room ? choice : best).place];
    }, []);
}

/** Draws a world: a gap in the orbits behind it, its moons on their paths, then the world itself, lit by Shrub. */
function createWorld(kind: IKind, size: ISize, { angle, orbit }: IPlace): ReadonlyArray<ICircle | ILine> {
    const middle = toPointAround(center, orbit, angle);
    const radius = kind.radius * size.scale;
    const origin: IPoint = { x: 0, y: 0 };
    const moons = kind.moons.flatMap(moon => {
        const path = toFirstPath(kind, size) + size.path * moon.path;
        const at = toPointAround(origin, path, moon.angle);
        const moonRadius = size.moon * (moon.path % 2 === 0 ? 1 : 0.8);
        return [
            { ...origin, isFilled: false, opacity: 0.6, radius: path, width: 1 },
            { ...at, isFilled: true, opacity: 1, radius: moonRadius, width: 1.4 },
            toDot(at, moonRadius, 0.6)
        ];
    });

    return [
        { ...origin, isFilled: true, opacity: 1, radius: toReach(kind, size) + 5, width: 0 },
        ...moons,
        { ...origin, isFilled: true, opacity: 1, radius: radius + 5, width: 0 },
        ...(kind.rings === undefined ? [] : createRings(radius, 180, 360)),
        { ...origin, isFilled: true, opacity: 1, radius, width: 2 },
        toDot(origin, radius, 0.2),
        createLight(radius, angle + 180),
        ...kind.createSurface(radius),
        ...(kind.rings === undefined ? [] : createRings(radius, 0, 180))
    ].map(shape => moveTo(shape, middle));
}

/** The rocks of the belt, each a rough shape of six sides. */
function createRocks(): ReadonlyArray<ILine> {
    return toSteps(0, rockCount - 1, 1).map(index => {
        const random = (offset: number): number => toRandom(rockSeed, index * 16 + offset);
        const middle = toPointAround(center, beltRadius + 0.7 * beltSpread * toBell(random(0), random(1)), 360 * index / rockCount - 5 + 10 * random(2));
        const size = 2.3 + 2.3 * random(3);
        const corners = toSteps(0, 5, 1).map(corner => toPointAround(middle, size * (0.75 + 0.4 * random(4 + corner)), 60 * corner + 20));
        return { opacity: 0.85, points: [...corners, corners[0]], width: 1.2 };
    });
}

/** The dust of the belt, with none inside the rocks. */
function createDust(rocks: ReadonlyArray<ILine>): ReadonlyArray<IStars> {
    const middles = rocks.map(({ points }) => ({ x: (points[0].x + points[3].x) / 2, y: (points[0].y + points[3].y) / 2 }));
    const dust = toSteps(0, dustCount - 1, 1).map(index => {
        const random = (offset: number): number => toRandom(dustSeed, index * 5 + offset);
        return {
            ...toPointAround(center, beltRadius + beltSpread * toBell(random(0), random(1)), 360 * random(2)),
            opacity: dustOpacities[Math.floor(random(3) * dustOpacities.length)],
            size: dustSizes[Math.floor(random(4) * dustSizes.length)]
        };
    }).filter(({ x, y }) => !middles.some(middle => Math.hypot(middle.x - x, middle.y - y) < 4.6));

    return dustSizes.flatMap(size => dustOpacities.map(opacity => ({
        opacity,
        points: dust.filter(grain => grain.size === size && grain.opacity === opacity).map(({ x, y }) => ({ x, y })),
        size
    })));
}

/** What is there however many worlds there are: the belt of rock, and the rays round Shrub, which is the sun. */
function createScenery(): IScenery {
    const rocks = createRocks();
    const rays: ReadonlyArray<ILine> = toSteps(0, 350, 10).map(angle => ({
        opacity: 0.9,
        points: [toPointAround(center, 46, angle), toPointAround(center, angle % 20 === 0 ? 53 : 58, angle)],
        width: 2
    }));
    return { circles: [], lines: [...rocks, ...rays], stars: createDust(rocks) };
}

/** Draws a world with its moons for each module, each on an orbit of its own. The six kinds of world are used in turn. */
export function createSolarSystemParts(count: number): ReadonlyArray<IPart> {
    if (count === 0) {
        return [];
    }

    const size = toSize(count);
    return (places[count - 1] ?? placeWorlds(count)).map((place, index) => {
        const kind = kinds[index % kinds.length];
        return {
            label: placeLabel(toPointAround(center, place.orbit, place.angle), toReach(kind, size)),
            lines: [{ opacity: 0.95, points: toSteps(0, 360, 4).map(angle => toPointAround(center, place.orbit, place.angle + angle)), width: 1.8 }],
            shapes: createWorld(kind, size, place)
        };
    });
}

/** Draws a solar system, seen from straight above: its worlds are an app's modules, with Shrub as the sun, and a sky of stars behind it. */
export function createSolarSystem(): IDrawing {
    return {
        core: { disc: { ...center, isFilled: true, opacity: 1, radius: coreRadius, width: 2.4 }, halo: [] },
        createParts: createSolarSystemParts,
        name,
        scenery: createScenery(),
        sky: createSky({ ...center, height: 252, share: 0.1, width: 252 })
    };
}
