import { ICircle, IDrawing, ILine, IPart, IPoint, IScenery } from "../models/drawing";
import { IPlace, IPlanet, LineStyle } from "../models/planet";

import { cutArea, cutLine, isInside } from "./area";
import { coastlines } from "./coastlines";
import { outlineLand, toCoast, toPlace } from "./land";
import { toRadians, toRandom, toSteps } from "./numbers";
import { shareBelts, toPlanetLines } from "./planet";
import { toDistance, toDot, toPointAround } from "./shapes";
import { createSky } from "./sky";

/** Defines a train of satellites, by where it is across the page. */
interface ITrain {
    /** Where its leader is. */
    readonly head: number;
    /** How far along its path its last satellite is, from `0` at the start to `1` at its leader. */
    readonly start: number;
    /** Where its path starts. */
    readonly tail: number;
}

/** Defines a fainter line beside a train's path. */
interface ITrace {
    /** Where it starts along the train, from `0` at its last satellite to `1` at its leader. */
    readonly from: number;
    /** How far above the path it is; less than 0 is below. */
    readonly height: number;
    /** How strongly it is drawn. */
    readonly opacity: number;
    /** Where it ends along the train. */
    readonly to: number;
}

/** Defines a line of cloud over the sea, in degrees. */
interface ICloud {
    /** How far north it is. */
    readonly latitude: number;
    /** How many degrees of longitude it runs for, to the east. */
    readonly length: number;
    /** Where it starts. */
    readonly longitude: number;
}

/** The Earth, seen from over the Atlantic, south of the equator. Only its top shows, as `horizon` has it. */
const earth: IPlanet = { center: { x: 640, y: 840 }, radius: 486, tilt: toRadians(-14) };
/** The longitude down the middle of it, in degrees. */
const middleLongitude = -36;
/** The outline of what shows of the Earth: its edge, then back along a shallow curve under it. */
const horizon: ReadonlyArray<IPoint> = [
    ...toSteps(-131, -49, 1).map(angle => toPointAround(earth.center, earth.radius, angle)),
    ...toSteps(-304, 304, 8).map(offset => ({ x: earth.center.x - offset, y: 542 - 52 * (offset / 310) ** 2 }))
];
/** The left and right sides of the part of the page that the land is in, and its top and bottom. */
const [landLeft, landRight, landTop, landBottom] = [332, 948, 352, 540];
/** How far up the lines that shade the land go on their way across it. */
const shadingRise = 340;
const name: IPoint = { x: 640, y: 600 };
/** The six trains, the nearest to the Earth first, which go to the right and to the left by turns. */
const trains: ReadonlyArray<ITrain> = [
    { head: 890, start: 0.4, tail: 346 },
    { head: 392, start: 0.35, tail: 950 },
    { head: 868, start: 0.45, tail: 352 },
    { head: 374, start: 0.38, tail: 944 },
    { head: 846, start: 0.43, tail: 360 },
    { head: 408, start: 0.4, tail: 936 }
];
/** The middle of where the leaders are that go to the right, then of those that go to the left. */
const middleHeads = [868, 391];
const traces: ReadonlyArray<ITrace> = [
    { from: 0.08, height: 8, opacity: 0.3, to: 0.93 },
    { from: 0.2, height: 14, opacity: 0.17, to: 0.84 },
    { from: 0.14, height: -8, opacity: 0.2, to: 0.9 }
];
/** How far from the middle of the Earth the lowest train is. */
const lowestLane = 528;
/** How far apart the trains are up to seven of them, and how much room there is for any more. */
const laneGap = 39;
const laneRoom = 6 * laneGap;
/** The space between two satellites of a train. */
const satelliteGap = 15;
const headRadius = 4.8;
/** Lines of cloud, each clear of the land. */
const clouds: ReadonlyArray<ICloud> = [
    { latitude: 47, length: 20, longitude: -42 },
    { latitude: 43, length: 16, longitude: -30 },
    { latitude: 33, length: 18, longitude: -58 },
    { latitude: 29, length: 18, longitude: -30 },
    { latitude: 56, length: 18, longitude: -34 },
    { latitude: 25, length: 16, longitude: -48 }
];
const townSeed = 23;
/** How many towns there are, and how many places are tried for them. */
const townCount = 150;
const townTries = 4000;
/** How far apart towns are, at least, and how far the longest road between two is. */
const townGap = 6;
const longestRoad = 26;
/** How far from the coast a town is, at least. */
const coastGap = 3;
const townSizes = [2, 2.6, 3.8];

/** Draws a line through places on the Earth, where it shows. */
function toEarthLines(places: ReadonlyArray<IPlace>, style: LineStyle): ReadonlyArray<ILine> {
    return toPlanetLines(earth, places, style).flatMap(line => cutLine(line, horizon));
}

/** The lines of latitude, every 10 degrees, and of longitude, every 15. */
function createGraticule(): ReadonlyArray<ILine> {
    const style: LineStyle = { opacity: 0.16, width: 0.8 };
    const parallels = toSteps(10, 80, 10).map(latitude => toSteps(-180, 180, 3).map(longitude => toPlace(latitude, longitude, middleLongitude)));
    const meridians = toSteps(-180, 165, 15).map(longitude => toSteps(-20, 88, 3).map(latitude => toPlace(latitude, longitude, middleLongitude)));
    return [...parallels, ...meridians].flatMap(places => toEarthLines(places, style));
}

/** Shades a piece of land with slanted lines. */
function createShading(land: ReadonlyArray<IPoint>): ReadonlyArray<ILine> {
    return toSteps(210, 1242, 8)
        .flatMap(y => cutLine({ opacity: 0.24, points: [{ x: landLeft, y }, { x: landRight, y: y - shadingRise }], width: 0.8 }, land))
        .filter(({ points: [from, to] }) => toDistance(from, to) > 4);
}

/** Chooses where the towns are: anywhere on the land, clear of the coast and of each other. */
function placeTowns(lands: ReadonlyArray<ReadonlyArray<IPoint>>): ReadonlyArray<IPoint> {
    return toSteps(0, townTries - 1, 1).reduce<ReadonlyArray<IPoint>>((towns, index) => {
        const town: IPoint = {
            x: landLeft + (landRight - landLeft) * toRandom(townSeed, 2 * index),
            y: landTop + (landBottom - landTop) * toRandom(townSeed, 2 * index + 1)
        };
        if (towns.length === townCount || towns.some(other => toDistance(other, town) <= townGap)) {
            return towns;
        }

        const around = toSteps(0, 315, 45).map(angle => toPointAround(town, coastGap, angle));
        const isClear = lands.some(land => isInside(town, land) && around.every(point => isInside(point, land)) && land.every(point => toDistance(point, town) > coastGap));
        return isClear ? [...towns, town] : towns;
    }, []);
}

/** Joins each town to the nearest of those after it, if that is near enough. */
function createRoads(towns: ReadonlyArray<IPoint>): ReadonlyArray<ILine> {
    return towns.slice(0, -1).flatMap((town, index) => {
        const nearest = towns.slice(index + 1).reduce((best, other) => toDistance(other, town) < toDistance(best, town) ? other : best);
        return toDistance(nearest, town) < longestRoad ? [{ opacity: 0.34, points: [town, nearest], width: 0.8 }] : [];
    });
}

/** Draws a line of cloud, which ripples as it goes. */
function createCloud({ latitude, length, longitude }: ICloud): ReadonlyArray<ILine> {
    const places = toSteps(0, 14, 0.25).map(step => toPlace(latitude + 1.1 * Math.sin(0.8 * step + latitude), longitude + length * step / 14, middleLongitude));
    return toEarthLines(places, { opacity: 0.55, width: 1.3 });
}

/** The edge of the Earth, and four fainter lines of air over it, each shorter than the one under it. */
function createEdge(): ReadonlyArray<ILine> {
    const toArc = (radius: number, reach: number): ReadonlyArray<IPoint> => {
        const angle = Math.asin(reach / radius) * 180 / Math.PI;
        return toSteps(0, 80, 1).map(step => toPointAround(earth.center, radius, -90 - angle + 2 * angle * step / 80));
    };
    return [
        { opacity: 1, points: toArc(earth.radius, 306), width: 2.2 },
        ...toSteps(0, 3, 1).map(index => ({ opacity: 0.6 - 0.14 * index, points: toArc(earth.radius + 4.5 + 4.5 * index, 300 - 30 * index), width: 1 }))
    ];
}

/** What is there however many modules there are: the Earth, with its land, its towns and the clouds over its sea. */
function createScenery(): IScenery {
    const coasts = coastlines.map(coastline => toCoast(coastline, middleLongitude));
    const lands = coasts.map(coast => cutArea(outlineLand(earth, coast), horizon)).filter(land => land.length > 0);
    const towns = placeTowns(lands);
    return {
        circles: [],
        lines: [
            ...createGraticule(),
            ...coasts.flatMap(coast => toEarthLines(coast, { opacity: 0.95, width: 1.4 })),
            ...lands.map(points => ({ isSolid: true, opacity: 0.07, points, width: 0 })),
            ...lands.flatMap(createShading),
            ...createRoads(towns),
            ...clouds.flatMap(createCloud),
            ...createEdge()
        ],
        stars: townSizes.map((size, index) => ({ opacity: 1, points: towns.filter((_, place) => place % townSizes.length === index), size }))
    };
}

/** The sky behind the drawing, with no stars where the Earth is in front of them. */
function createTrainsSky(): IScenery {
    const sky = createSky({ height: 250, share: 0.18, width: 336, x: 640, y: 286 });
    return { ...sky, stars: sky.stars.map(group => ({ ...group, points: group.points.filter(point => !isInside(point, horizon)) })) };
}

/** Draws a train on a path of its own, over those before it. `scale` is how far apart the trains are, beside how far up to seven are. */
function createTrain(index: number, scale: number): IPart {
    const { head, start, tail } = trains[index % trains.length];
    const radius = lowestLane + index * laneGap * scale;
    // the leaders on each side go into line as the trains close up, which keeps their names apart
    const middleHead = middleHeads[index % 2];
    const toAngle = (x: number): number => -90 + Math.asin((x - earth.center.x) / radius) * 180 / Math.PI;
    const from = toAngle(tail);
    const to = toAngle(middleHead + (head - middleHead) * scale);
    const toPoint = (along: number, height: number = 0): IPoint => toPointAround(earth.center, radius + height, from + (to - from) * along);
    // a line from one share of the path to another
    const toLine = (style: LineStyle, first: number, last: number, height?: number): ILine =>
        ({ ...style, points: toSteps(0, 30, 1).map(step => toPoint(first + (last - first) * step / 30, height)) });
    const toShare = (along: number): number => start + (1 - start) * along;

    const count = Math.max(4, Math.floor((1 - start) * toRadians(Math.abs(to - from)) * radius / satelliteGap));
    const leader = toPoint(1);
    // past the room round the leader, however small it is
    const reach = headRadius + 8.2 * scale;
    const side = index % 2 === 0 ? 0.5 : -0.5;
    const shapes: ReadonlyArray<ICircle | ILine> = [
        ...toSteps(0, count - 1, 1).map(place => toDot(toPoint(toShare(place / count)), 1.4 + 1.8 * place / count, 0.45 + 0.55 * place / count)),
        { opacity: 1, points: [{ x: leader.x - reach, y: leader.y }, { x: leader.x + reach, y: leader.y }], width: 1 },
        { opacity: 1, points: [{ x: leader.x, y: leader.y - reach }, { x: leader.x, y: leader.y + reach }], width: 1 },
        { ...leader, isFilled: true, opacity: 1, radius: headRadius + 5.5 * scale, width: 0 },
        toDot(leader, headRadius, 1)
    ];
    return {
        label: { side, x: leader.x + 40 * side, y: leader.y + 3 },
        lines: [
            toLine({ opacity: 0.32, width: 1 }, 0, start),
            toLine({ opacity: 0.75, width: 1.3 }, start, 1),
            ...traces.map(trace => toLine({ opacity: trace.opacity, width: 0.8 }, toShare(trace.from), toShare(trace.to), trace.height * scale))
        ],
        shapes
    };
}

/** Draws a train of satellites for each module, one over another. Up to six modules share six trains out; past that, each has one, and past seven they close up to fit. */
export function createTrainsParts(count: number): ReadonlyArray<IPart> {
    const total = Math.max(count, trains.length);
    const scale = Math.min(1, laneRoom / (total - 1) / laneGap);
    const all = toSteps(0, total - 1, 1).map(index => createTrain(index, scale));
    return count <= trains.length ? shareBelts(all, count) : all;
}

/** Draws the horizon of the Earth, which is Shrub, with an app's modules as trains of satellites that pass over it. */
export function createTrains(): IDrawing {
    return {
        core: {
            // only keeps the Earth's lines off Shrub's label, so it has no line: the Earth is what shows
            disc: { isFilled: true, opacity: 1, radius: 46, width: 0, x: 640, y: 430 },
            halo: []
        },
        createParts: createTrainsParts,
        name,
        scenery: createScenery(),
        sky: createTrainsSky()
    };
}
