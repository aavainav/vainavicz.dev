import { ICircle, IDrawing, ILabel, ILine, IPart, IPoint, IScenery, IStars } from "../models/drawing";
import { IPlace, IPlanet, LineStyle } from "../models/planet";

import { cities } from "./cities";
import { coastlines } from "./coastlines";
import { toRadians, toRandom, toSteps } from "./numbers";
import { placePoint, toPlanetLines } from "./planet";
import { toDot, toPointAround } from "./shapes";
import { createSky } from "./sky";

/** Defines the light of a city. */
interface ILight extends IPoint {
    /** How strongly it is drawn. */
    readonly opacity: number;
    /** How wide it is. */
    readonly size: number;
}

/** Defines a great city, and how the power line to it is held. */
interface IHub extends IPoint {
    /** How far up the power line from Shrub is held in its middle; less than 0 is down. */
    readonly arch: number;
}

/** Defines which of the six great cities one module has. */
interface IShare {
    /** The cities, by their place in the list. */
    readonly hubs: ReadonlyArray<number>;
    /** The one its name is beside. */
    readonly named: number;
}

/** Defines a city joined to a power grid. */
interface INode {
    /** The place in the grid of the city it is joined to. */
    readonly from: number;
    /** Its own place in the grid. */
    readonly index: number;
    /** How far apart the two are. */
    readonly length: number;
}

/** Defines a power grid as it is joined up. */
interface IGrid {
    /** The cities joined so far, in the order they were. */
    readonly joined: ReadonlyArray<INode>;
    /** The cities still to join, each with the nearest one that is. */
    readonly waiting: ReadonlyArray<INode>;
}

/** The Earth, seen from over the Atlantic, a little north of the equator. */
const earth: IPlanet = { center: { x: 640, y: 286 }, radius: 222, tilt: toRadians(17) };
/** The longitude down the middle of it, in degrees. */
const middleLongitude = -38;
const name: IPoint = { x: 640, y: 604 };
const coreRadius = 44;
/** Mexico City, New York, London, Cairo, Lagos and São Paulo. */
const greatCities: ReadonlyArray<IHub> = [
    { arch: 14, ...placeCity(19.43, -99.13) },
    { arch: 20, ...placeCity(40.71, -74) },
    { arch: 20, ...placeCity(51.5, -0.13) },
    { arch: 14, ...placeCity(30.06, 31.25) },
    { arch: -8, ...placeCity(6.45, 3.39) },
    { arch: -12, ...placeCity(-23.55, -46.63) }
];
/** How the six great cities are shared out among one to six modules. */
const shares: ReadonlyArray<ReadonlyArray<IShare>> = [
    [{ hubs: [0, 1, 2, 3, 4, 5], named: 3 }],
    [{ hubs: [0, 1, 2], named: 1 }, { hubs: [3, 4, 5], named: 4 }],
    [{ hubs: [0, 1], named: 0 }, { hubs: [2, 3], named: 2 }, { hubs: [4, 5], named: 4 }],
    [{ hubs: [0], named: 0 }, { hubs: [1, 2], named: 1 }, { hubs: [3, 4], named: 3 }, { hubs: [5], named: 5 }],
    [{ hubs: [0], named: 0 }, { hubs: [1], named: 1 }, { hubs: [2, 3], named: 2 }, { hubs: [4], named: 4 }, { hubs: [5], named: 5 }],
    [0, 1, 2, 3, 4, 5].map(hub => ({ hubs: [hub], named: hub }))
];
/** How far apart great cities past the six are, at least; closer only once there is no room left. */
const hubGaps = [34, 17, 8, 4];
/** How near Shrub, and how far from it, a great city past the six can be. */
const nearestHub = 85;
const furthestHub = 200;
/** How near the middle of a city the line to another's name can pass: just clear of the room round its dot. */
const labelClearance = 13;
/** How many cities all the power grids together join, at most. */
const gridCount = 1260;
/** How far apart the cities a grid joins are, at least, across and down together. */
const gridGap = 4.2;
/** The longest line between two cities of a grid. */
const longestLink = 34;
/** The longest of the extra lines, and the share of them drawn. */
const longestExtra = 14.3;
const extraShare = 0.4;
const extraSeed = 16;
const gridStyle: LineStyle = { opacity: 0.5, width: 0.9 };

/** A place on the Earth, from its latitude and longitude in degrees. */
function toPlace(latitude: number, longitude: number): IPlace {
    return { latitude: toRadians(latitude), longitude: toRadians(longitude - middleLongitude) };
}

/** Where a city is in the drawing, from its latitude and longitude in degrees. */
function placeCity(latitude: number, longitude: number): IPoint {
    const { x, y } = placePoint(earth, toPlace(latitude, longitude));
    return { x, y };
}

/** How far apart two points are. */
function toDistance(first: IPoint, second: IPoint): number {
    return Math.hypot(first.x - second.x, first.y - second.y);
}

/** The angle of a point round Shrub, in degrees. */
function toAngle({ x, y }: IPoint): number {
    return Math.atan2(y - earth.center.y, x - earth.center.x) * 180 / Math.PI;
}

/** The place in a list of the point nearest to another. */
function findNearest(points: ReadonlyArray<IPoint>, point: IPoint): number {
    const distances = points.map(other => toDistance(other, point));
    return distances.indexOf(Math.min(...distances));
}

/** The lights of the world's cities, the largest first. */
function createLights(): ReadonlyArray<ILight> {
    return cities.flatMap(({ opacity, places, size }) => toSteps(0, places.length - 2, 2)
        .map(index => ({ ...placeCity(places[index] / 100, places[index + 1] / 100), opacity, size })));
}

/** The great cities for a number of modules past six: the six, then the largest others that are well apart from those before them. */
function chooseHubs(count: number, lights: ReadonlyArray<ILight>): ReadonlyArray<IHub> {
    const choices = lights.filter(light => {
        const distance = toDistance(light, earth.center);
        return distance > nearestHub && distance < furthestHub;
    });

    return hubGaps.reduce((chosen, gap) => choices.reduce((hubs, { x, y }) => {
        const hasRoom = hubs.length < count && hubs.every(hub => toDistance(hub, { x, y }) > gap);
        return hasRoom ? [...hubs, { arch: y < earth.center.y ? 17 : -10, x, y }] : hubs;
    }, chosen), greatCities);
}

/** Joins cities to the first of them, each to the nearest already joined, so that the lines are as short as they can be. */
function joinCities(points: ReadonlyArray<IPoint>): ReadonlyArray<INode> {
    const start: IGrid = { joined: [], waiting: points.slice(1).map((point, index) => ({ from: 0, index: index + 1, length: toDistance(point, points[0]) })) };
    return points.slice(1).reduce<IGrid>(({ joined, waiting }) => {
        const next = waiting.reduce((nearest, node) => node.length < nearest.length ? node : nearest);
        const left = waiting.filter(node => node !== next).map(node => {
            const length = toDistance(points[node.index], points[next.index]);
            return length < node.length ? { ...node, from: next.index, length } : node;
        });
        return { joined: [...joined, next], waiting: left };
    }, start).joined;
}

/** Draws the power grid of a great city, whose own cities are the largest first: a line that goes along every link and back, so that a whole grid is one line, and one more for each group of cities too far from the rest to be joined. */
function createGrid(hub: IPoint, lights: ReadonlyArray<IPoint>, size: number): ReadonlyArray<ILine> {
    const points = lights.reduce<ReadonlyArray<IPoint>>((kept, { x, y }) =>
        kept.length < size && kept.every(point => Math.abs(point.x - x) + Math.abs(point.y - y) > gridGap) ? [...kept, { x, y }] : kept, [hub]);
    const nodes = joinCities(points);
    const links = nodes.filter(({ length }) => length < longestLink);
    const starts = [0, ...nodes.filter(({ length }) => length >= longestLink).map(({ index }) => index)];

    // a few more lines between neighbours, so that it reads as a grid and not a tree
    const extras = points.map((point, index) => points
        .map((other, place) => ({ length: toDistance(point, other), place }))
        .filter(({ length, place }) => place !== index && length < longestExtra)
        .sort((a, b) => a.length - b.length)
        .slice(0, 3)
        .filter(({ place }) => toRandom(extraSeed, index * points.length + place) < extraShare)
        .map(({ place }) => points[place]));

    const walk = (index: number): ReadonlyArray<IPoint> => [
        points[index],
        ...extras[index].flatMap(other => [other, points[index]]),
        ...links.filter(({ from }) => from === index).flatMap(link => [...walk(link.index), points[index]])
    ];
    return starts.map(walk).filter(route => route.length > 1).map(route => ({ ...gridStyle, points: route }));
}

/** The power line from Shrub to a great city, held up in a shallow arch. It stops just short of both. */
function createPowerLine(hub: IHub): ILine {
    const { center } = earth;
    const middle: IPoint = { x: (center.x + hub.x) / 2, y: (center.y + hub.y) / 2 - hub.arch };
    const points = toSteps(0, 26, 1).map(step => step / 26).map(along => ({
        x: (1 - along) ** 2 * center.x + 2 * along * (1 - along) * middle.x + along ** 2 * hub.x,
        y: (1 - along) ** 2 * center.y + 2 * along * (1 - along) * middle.y + along ** 2 * hub.y
    }));
    return { opacity: 1, points: points.filter(point => toDistance(point, center) > coreRadius + 5 && toDistance(point, hub) > 8), width: 1.9 };
}

/** The line from a great city to where a name goes, at an angle just outside the Earth. */
function createLead(hub: IPoint, angle: number): ILine {
    const end = toPointAround(earth.center, earth.radius + 16, angle);
    const share = 15 / toDistance(hub, end);
    return { opacity: 0.75, points: [{ x: hub.x + (end.x - hub.x) * share, y: hub.y + (end.y - hub.y) * share }, end], width: 1 };
}

/** The lights of some cities, those drawn alike together. */
function groupLights(lights: ReadonlyArray<ILight>): ReadonlyArray<IStars> {
    return cities
        .map(({ opacity, size }) => ({ opacity, points: lights.filter(light => light.size === size).map(({ x, y }) => ({ x, y })), size }))
        .filter(({ points }) => points.length > 0);
}

/** A great city: a glow, a cross of light, and a dot with a little room round it. */
function createCity({ x, y }: IPoint): ReadonlyArray<ICircle | ILine> {
    return [
        toDot({ x, y }, 26, 0.07),
        toDot({ x, y }, 17, 0.11),
        toDot({ x, y }, 10, 0.2),
        { opacity: 1, points: [{ x: x - 19, y }, { x: x + 19, y }], width: 1.2 },
        { opacity: 1, points: [{ x, y: y - 19 }, { x, y: y + 19 }], width: 1.2 },
        { isFilled: true, opacity: 1, radius: 10.7, width: 0, x, y },
        toDot({ x, y }, 5.2, 1)
    ];
}

/** Where a name goes at an angle outside the Earth: beside it, or over or under it near the top and the bottom. */
function placeLabel(angle: number): ILabel {
    const { x, y } = toPointAround(earth.center, earth.radius + 24, angle);
    const lean = Math.cos(toRadians(angle));
    const side = Math.abs(lean) < 0.3 ? 0 : Math.sign(lean) / 2;
    return { side, x: x + 8 * side, y };
}

/** Which side of the line from one point to another a third is on: more than 0, or less. */
function toTurn(from: IPoint, to: IPoint, point: IPoint): number {
    return (to.x - from.x) * (point.y - from.y) - (to.y - from.y) * (point.x - from.x);
}

/** Whether the line from one city to its name crosses another's. */
function isCrossing(first: ILine, second: ILine): boolean {
    const [firstCity, firstName] = first.points;
    const [secondCity, secondName] = second.points;
    return toTurn(firstCity, firstName, secondCity) * toTurn(firstCity, firstName, secondName) < 0
        && toTurn(secondCity, secondName, firstCity) * toTurn(secondCity, secondName, firstName) < 0;
}

/** Whether a line passes under a city. */
function isUnder({ points: [from, to] }: ILine, city: IPoint): boolean {
    const length = toDistance(from, to);
    const along = ((city.x - from.x) * (to.x - from.x) + (city.y - from.y) * (to.y - from.y)) / length ** 2;
    return along > 0 && along < 1 && Math.abs(toTurn(from, to, city)) / length < labelClearance;
}

/** How many times the lines from some cities to their names, at the angles given, cross each other or pass under any city. */
function countTangles(beside: ReadonlyArray<IHub>, angles: ReadonlyArray<number>, hubs: ReadonlyArray<IHub>): number {
    const leads = beside.map((city, index) => createLead(city, angles[index]));
    return leads.reduce((total, lead, index) => total
        + leads.slice(0, index).filter(other => isCrossing(lead, other)).length
        + hubs.filter(hub => hub !== beside[index] && isUnder(lead, hub)).length, 0);
}

/** Puts the cities on one side of the Earth in the order of their names, from the top: by height, then with neighbours swapped wherever that leaves fewer lines in the way of each other. */
function orderNames(beside: ReadonlyArray<IHub>, angles: ReadonlyArray<number>, hubs: ReadonlyArray<IHub>): ReadonlyArray<IHub> {
    const swaps = beside.flatMap(() => toSteps(1, beside.length - 1, 1));
    return swaps.reduce<ReadonlyArray<IHub>>((order, index) => {
        const swapped = [...order.slice(0, index - 1), order[index], order[index - 1], ...order.slice(index + 1)];
        return countTangles(swapped, angles, hubs) < countTangles(order, angles, hubs) ? swapped : order;
    }, beside.toSorted((a, b) => a.y - b.y));
}

/** The angles that the names are at. Up to six, each is straight out from its city; past that, they are evenly spaced down the side of the Earth their city is on. */
function toLabelAngles(hubs: ReadonlyArray<IHub>): ReadonlyArray<number> {
    if (hubs.length <= greatCities.length) {
        return hubs.map(toAngle);
    }

    const placed = [true, false].flatMap(isLeft => {
        const beside = hubs.filter(({ x }) => x < earth.center.x === isLeft);
        const angles = beside.map((_, place) => {
            const angle = Math.asin(1.84 * (place + 0.5) / beside.length - 0.92) * 180 / Math.PI;
            return isLeft ? 180 - angle : angle;
        });
        return orderNames(beside, angles, hubs).map((hub, place) => ({ angle: angles[place], hub }));
    });
    const angles = new Map(placed.map(({ angle, hub }) => [hub, angle]));
    return hubs.map(hub => angles.get(hub) ?? toAngle(hub));
}

/** The lines of latitude and longitude, every 15 degrees. */
function createGraticule(): ReadonlyArray<ILine> {
    const style: LineStyle = { opacity: 0.12, width: 0.8 };
    const parallels = toSteps(-60, 75, 15).map(latitude => toSteps(-180, 180, 4).map(longitude => toPlace(latitude, longitude)));
    const meridians = toSteps(-180, 165, 15).map(longitude => toSteps(-88, 88, 4).map(latitude => toPlace(latitude, longitude)));
    return [...parallels, ...meridians].flatMap(places => toPlanetLines(earth, places, style));
}

/** Closes the outline of land that goes over the edge of the Earth, along the edge. */
function closeAlongRim(points: ReadonlyArray<IPoint>): ReadonlyArray<IPoint> {
    const from = toAngle(points[points.length - 1]);
    // the shorter way round
    const turn = (toAngle(points[0]) - from + 540) % 360 - 180;
    return [...points, ...toSteps(0, 12, 1).map(step => toPointAround(earth.center, earth.radius, from + turn * step / 12))];
}

/** Draws a piece of land: its area, faintly, then its coast. */
function createLand(coastline: ReadonlyArray<number>): ReadonlyArray<ILine> {
    const places = toSteps(0, coastline.length - 2, 2).map(index => toPlace(coastline[index] / 100, coastline[index + 1] / 100));
    // starts on the far side, if any of it is there, so that no piece of it on this side is cut in two
    const hidden = places.findIndex(place => !placePoint(earth, place).isFacing);
    const outline = hidden < 0 ? places : [...places.slice(hidden), ...places.slice(1, hidden + 1)];
    const areas = toPlanetLines(earth, outline, { opacity: 0.055, width: 0 })
        .map(area => ({ ...area, isSolid: true, points: hidden < 0 ? area.points : closeAlongRim(area.points) }));
    return [...areas, ...toPlanetLines(earth, outline, { opacity: 0.55, width: 1 })];
}

/** What is there however many modules there are: the Earth, with its land, and the marks round Shrub, which is the power station. */
function createScenery(): IScenery {
    const { center, radius } = earth;
    const marks: ReadonlyArray<ILine> = toSteps(0, 345, 15).map(angle => ({
        opacity: 0.7,
        points: [toPointAround(center, coreRadius + 9, angle), toPointAround(center, coreRadius + (angle % 30 === 0 ? 23 : 17), angle)],
        width: 1.3
    }));
    return {
        circles: [
            { ...center, isFilled: true, opacity: 1, radius, width: 2.1 },
            { ...center, isFilled: false, opacity: 0.5, radius: radius + 5, width: 1.1 },
            { ...center, isFilled: false, opacity: 0.26, radius: radius + 10, width: 0.9 }
        ],
        lines: [...createGraticule(), ...coastlines.flatMap(createLand), ...marks],
        stars: []
    };
}

/** Draws a great city for each module, with a power grid that joins the cities nearest to it, and a power line from Shrub. Up to six modules share six cities out; past that, each has one of its own. */
export function createElectricGlobeParts(count: number): ReadonlyArray<IPart> {
    if (count === 0) {
        return [];
    }

    const lights = createLights();
    const hubs = chooseHubs(count, lights);
    const angles = toLabelAngles(hubs);
    const owners = lights.map(light => findNearest(hubs, light));
    const regions = hubs.map((hub, index) => {
        const own = lights.filter((_, place) => owners[place] === index);
        return {
            lines: [...createGrid(hub, own, Math.round(gridCount / hubs.length)), createPowerLine(hub), createLead(hub, angles[index])],
            shapes: [...groupLights(own), ...createCity(hub)]
        };
    });

    return (shares[count - 1] ?? hubs.map((_, index) => ({ hubs: [index], named: index }))).map(share => ({
        label: placeLabel(angles[share.named]),
        lines: share.hubs.flatMap(hub => regions[hub].lines),
        shapes: share.hubs.flatMap(hub => regions[hub].shapes)
    }));
}

/** Draws the Earth at night, seen from over the Atlantic: an app's modules are great cities, each with its power grid, and Shrub is the power station in the middle. */
export function createElectricGlobe(): IDrawing {
    const { center, radius } = earth;
    return {
        core: {
            disc: { ...center, isFilled: true, opacity: 1, radius: coreRadius, width: 2 },
            halo: [{ ...center, isFilled: false, opacity: 0.45, radius: coreRadius + 6, width: 1 }]
        },
        createParts: createElectricGlobeParts,
        name,
        scenery: createScenery(),
        sky: createSky({ ...center, height: radius + 30, share: 0.02, width: radius + 34 })
    };
}
