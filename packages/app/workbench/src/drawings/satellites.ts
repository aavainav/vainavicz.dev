import { ICircle, IDrawing, ILabel, ILine, IPart, IPoint, IScenery } from "../models/drawing";
import { IPlanet, LineStyle } from "../models/planet";

import { cutLine } from "./area";
import { coastlines } from "./coastlines";
import { outlineLand, toCoast, toPlace } from "./land";
import { toRadians, toSteps } from "./numbers";
import { toPlanetLines } from "./planet";
import { toDistance, toDot, toPointAround, turnPoint } from "./shapes";
import { createSky } from "./sky";

/** Defines how an orbit lies round the Earth. */
interface IPlane {
    /** How far the side of it in front of the Earth leans down, in degrees: at `90` it would be a circle round the Earth. */
    readonly lean: number;
    /** How far it is turned clockwise on the page, in degrees. */
    readonly turn: number;
}

/** Defines an orbit, with its satellite. */
interface IOrbit {
    /** How it lies. */
    readonly plane: IPlane;
    /** Its radius. */
    readonly radius: number;
    /** What the satellite, and what else goes round with it, is multiplied by. */
    readonly scale: number;
    /** How far round it the satellite is, in degrees: from `0` to `180` is the half in front of the Earth. */
    readonly start: number;
}

/** Defines which of the six orbits one module has. */
interface IShare {
    /** The one its name is beside. */
    readonly named: number;
    /** The orbits, from the lowest. */
    readonly orbits: ReadonlyArray<number>;
}

/** Defines a point of something that goes round the Earth. */
interface ISpacePoint extends IPoint {
    /** Where it is: on the half of its circle in front of the Earth, or on the half behind it, in sight or hidden by the Earth. */
    readonly zone: "behind" | "front" | "hidden";
}

/** The Earth, seen from over the Atlantic, which leaves room for Shrub's label. */
const earth: IPlanet = { center: { x: 640, y: 286 }, radius: 84, tilt: toRadians(16) };
/** The longitude down the middle of it, in degrees. */
const middleLongitude = -34;
/** How far out the lowest and the highest orbit are, and where the names are. */
const lowest = 126;
const highest = 236;
const nameReach = 252;
/** How far round the six orbits their satellites are. */
const starts = [62, 128, 184, 242, 302, 2];
/** How the six orbits are shared out among one to six modules. */
const shares: ReadonlyArray<ReadonlyArray<IShare>> = [
    [{ named: 0, orbits: [0, 1, 2, 3, 4, 5] }],
    [{ named: 0, orbits: [0, 1, 2] }, { named: 3, orbits: [3, 4, 5] }],
    [{ named: 0, orbits: [0, 1] }, { named: 2, orbits: [2, 3] }, { named: 4, orbits: [4, 5] }],
    [{ named: 0, orbits: [0] }, { named: 1, orbits: [1, 2] }, { named: 3, orbits: [3, 4] }, { named: 5, orbits: [5] }],
    [{ named: 0, orbits: [0] }, { named: 1, orbits: [1] }, { named: 3, orbits: [2, 3] }, { named: 4, orbits: [4] }, { named: 5, orbits: [5] }],
    [0, 1, 2, 3, 4, 5].map(orbit => ({ named: orbit, orbits: [orbit] }))
];
/** How the lines from the satellites to their names lie, and every orbit past six. */
const namePlane: IPlane = { lean: 38, turn: 9 };
/** How far behind its satellite each dot on an orbit is, in degrees. */
const dots = [110, 132, 154, 228, 250];
/** The size of the smallest piece of land drawn, in square units. */
const smallestLand = 5;
/** The clouds over the sea: the latitude and the longitude each starts at, and how many degrees it goes east. */
const clouds = [[47, -46, 26], [41, -38, 18], [-34, -30, 34], [-41, -16, 22], [63, -20, 20], [33, -62, 14], [-26, -2, 16]];

/** The point at an angle, in degrees, on a circle round the Earth that lies as the plane does. */
function toSpacePoint({ lean, turn }: IPlane, radius: number, angle: number): ISpacePoint {
    const { center } = earth;
    const flat = toPointAround({ x: 0, y: 0 }, radius, angle);
    const point = turnPoint({ x: center.x + flat.x, y: center.y + flat.y * Math.sin(toRadians(lean)) }, center, turn);
    if (Math.sin(toRadians(angle)) >= 0) {
        return { ...point, zone: "front" };
    }

    return { ...point, zone: toDistance(point, center) < earth.radius + 9 ? "hidden" : "behind" };
}

/** Cuts a line wherever it goes from one zone to another, and draws the pieces in sight, those behind the Earth thinner and fainter. */
function toOrbitLines(points: ReadonlyArray<ISpacePoint>, { opacity, width }: LineStyle): ReadonlyArray<ILine> {
    const cuts = points.flatMap(({ zone }, index) => zone === points[index - 1]?.zone ? [] : [index]);
    return cuts
        .map((cut, index) => {
            const end = cuts[index + 1] ?? points.length;
            const next = points[end];
            // where the next piece is in sight too, this one goes up to it
            const isJoined = next !== undefined && next.zone !== "hidden";
            return { points: points.slice(cut, isJoined ? end + 1 : end).map(({ x, y }) => ({ x, y })), zone: points[cut].zone };
        })
        .filter(piece => piece.points.length > 1 && piece.zone !== "hidden")
        .map(piece => piece.zone === "front"
            ? { opacity, points: piece.points, width }
            : { opacity: 0.32 * opacity, points: piece.points, width: Math.max(0.9, 0.7 * width) });
}

/** A satellite, heading at an angle in degrees: its body, with an aerial, between two panels. */
function createSatellite({ x, y }: IPoint, heading: number, scale: number, opacity: number): ReadonlyArray<ICircle | ILine> {
    const toLine = (corners: ReadonlyArray<readonly [number, number]>): ReadonlyArray<IPoint> =>
        corners.map(([across, down]) => turnPoint({ x: x + scale * across, y: y + scale * down }, { x, y }, heading));
    const toBox = (left: number, right: number, height: number): ILine => ({
        isFilled: true,
        opacity,
        points: toLine([[left, -height], [right, -height], [right, height], [left, height], [left, -height]]),
        width: 1.3
    });
    return [
        { isFilled: true, opacity, radius: 9 * scale, width: 0, x, y },
        toBox(-17, -6, 4.5),
        toBox(6, 17, 4.5),
        toBox(-4, 4, 5.5),
        ...[-11.5, 11.5].map(across => ({ opacity: 0.7 * opacity, points: toLine([[across, -4.5], [across, 4.5]]), width: 1 })),
        { opacity, points: toLine([[0, 5.5], [0, 9.5]]), width: 1.2 }
    ];
}

/** The satellite on an orbit, smaller and fainter when it is behind the Earth, and the dots that go round with it. */
function createTravellers({ plane, radius, scale, start }: IOrbit): ReadonlyArray<ICircle | ILine> {
    const beads = dots.map(angle => toSpacePoint(plane, radius, start + angle)).flatMap(point => {
        if (point.zone === "front") {
            return [{ isFilled: true, opacity: 1, radius: 4.1 * scale, width: 0, x: point.x, y: point.y }, toDot(point, 2.4 * scale, 1)];
        }

        return point.zone === "behind" ? [toDot(point, 1.68 * scale, 0.5)] : [];
    });

    const place = toSpacePoint(plane, radius, start);
    const before = toSpacePoint(plane, radius, start - 1);
    const after = toSpacePoint(plane, radius, start + 1);
    const heading = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI;
    return [...beads, ...(place.zone === "behind" ? createSatellite(place, heading, 0.88 * scale, 0.6) : createSatellite(place, heading, 1.1 * scale, 1))];
}

/** Draws an orbit: its line, a fainter one just outside it, its satellite, and a line from that to its name, which the highest has no room for. */
function createOrbit(orbit: IOrbit): IPart {
    const { plane, radius, scale, start } = orbit;
    const lineStart = radius + 16;
    const hasLine = lineStart < nameReach;
    const toCircle = (reach: number): ReadonlyArray<ISpacePoint> => toSteps(0, 360, 3).map(angle => toSpacePoint(plane, reach, angle));
    const lead = hasLine ? toSteps(0, 6, 1).map(step => toSpacePoint(namePlane, lineStart + (nameReach - lineStart) * step / 6, start)) : [];
    return {
        label: placeLabel(toSpacePoint(namePlane, hasLine ? nameReach : nameReach - 6, start)),
        lines: [
            ...toOrbitLines(toCircle(radius), { opacity: 1, width: 1.7 }),
            ...toOrbitLines(toCircle(radius + 5 * scale), { opacity: 0.4, width: 0.9 }),
            ...toOrbitLines(lead, { opacity: 0.8, width: 1 })
        ],
        shapes: createTravellers(orbit)
    };
}

/** Where a name goes: just past a point, straight out from the Earth, and centred if it is near the top or the bottom. */
function placeLabel(point: IPoint): ILabel {
    const { center } = earth;
    const distance = toDistance(point, center);
    const across = (point.x - center.x) / distance;
    return {
        side: Math.abs(across) > 0.15 ? Math.sign(across) / 2 : 0,
        x: center.x + across * (distance + 31),
        y: center.y + (point.y - center.y) / distance * (distance + 35)
    };
}

/** How far round its orbit each satellite is past six, from the lowest orbit: on the right and on the left by turns, with the names evenly spaced down each side. Down a side, a high orbit and a low one take turns, the highest of each first, so that neighbours are well apart and the lowest are in front of the Earth. */
function spreadStarts(count: number): ReadonlyArray<number> {
    return toSteps(0, count - 1, 1).map(index => {
        const isLeft = index % 2 === 1;
        const beside = isLeft ? Math.floor(count / 2) : Math.ceil(count / 2);
        const low = Math.floor(beside / 2);
        const rank = Math.floor(index / 2);
        const place = rank < low ? 2 * (low - 1 - rank) + 1 : 2 * (beside - 1 - rank);
        const angle = Math.asin(1.84 * (place + 0.5) / beside - 0.92) * 180 / Math.PI;
        return isLeft ? 180 - angle : angle;
    });
}

/** The orbits for a number of modules from six: evenly spaced, from the lowest to the highest. */
function placeOrbits(count: number): ReadonlyArray<IOrbit> {
    const isOriginal = count === starts.length;
    return (isOriginal ? starts : spreadStarts(count)).map((start, index) => ({
        plane: isOriginal ? { lean: index % 2 === 0 ? 39.5 : 36.5, turn: 12 - 1.2 * index } : namePlane,
        radius: lowest + (highest - lowest) * index / (count - 1),
        scale: (starts.length / count) ** 0.6,
        start
    }));
}

/** The lines of the Earth's surface that aren't land, which leave room for Shrub's label. */
function createSurface(): ReadonlyArray<ILine> {
    const grid: LineStyle = { opacity: 0.2, width: 0.8 };
    const parallels = toSteps(-60, 60, 30).map(latitude => toSteps(-180, 180, 4).map(longitude => toPlace(latitude, longitude, middleLongitude)));
    const meridians = toSteps(-180, 150, 30).map(longitude => toSteps(-90, 90, 4).map(latitude => toPlace(latitude, longitude, middleLongitude)));
    const winds = clouds.map(([latitude, longitude, length]) => toSteps(0, 10, 1)
        .map(step => toPlace(latitude + 2.2 * Math.sin(0.9 * step + latitude), longitude + length * step / 10, middleLongitude)));
    return [
        ...[...parallels, ...meridians].flatMap(places => toPlanetLines(earth, places, grid)),
        ...winds.flatMap(places => toPlanetLines(earth, places, { opacity: 0.75, width: 1.5 }))
    ].flatMap(clearLabel);
}

/** Cuts out the part of a line that is in the room kept for Shrub's label. */
function clearLabel(line: ILine): ReadonlyArray<ILine> {
    const { points } = line;
    const isShown = ({ x, y }: IPoint): boolean => Math.abs(x - earth.center.x) >= 37 || Math.abs(y - earth.center.y) >= 20;
    const first = points.findIndex(point => !isShown(point));
    if (first < 0) {
        return [line];
    }

    // no line comes back to the label once it has left it
    const rest = points.slice(first).findIndex(isShown);
    return [points.slice(0, first), rest < 0 ? [] : points.slice(first + rest)]
        .filter(piece => piece.length > 1)
        .map(piece => ({ ...line, points: piece }));
}

/** The lines that hatch the land, from one side of the Earth to the other, just inside its edge. */
function createHatching(): ReadonlyArray<ILine> {
    const { center, radius } = earth;
    const angle = Math.atan(0.55);
    return toSteps(-radius, radius, 6).map(down => down * Math.cos(angle)).map(offset => {
        const half = Math.sqrt((radius - 1) ** 2 - offset ** 2);
        const points = [-half, half].map(along => ({
            x: center.x + offset * Math.sin(angle) + along * Math.cos(angle),
            y: center.y + offset * Math.cos(angle) - along * Math.sin(angle)
        }));
        return { opacity: 0.33, points, width: 0.8 };
    });
}

/** How large an area is, in square units. */
function toSize(area: ReadonlyArray<IPoint>): number {
    return Math.abs(area.reduce((sum, { x, y }, index) => {
        const next = area[(index + 1) % area.length];
        return sum + x * next.y - next.x * y;
    }, 0)) / 2;
}

/** The land, hatched, with its coast, but for the islands that would be only specks. */
function createLand(): ReadonlyArray<ILine> {
    const land = coastlines
        .map(coastline => toCoast(coastline, middleLongitude))
        .map(coast => ({ area: outlineLand(earth, coast), coast }))
        .filter(({ area }) => toSize(area) >= smallestLand);
    const areas = land.map(({ area }) => area);
    const hatching = createHatching().flatMap(line => areas.flatMap(area => cutLine(line, area)));
    return [
        ...land.flatMap(({ coast }) => toPlanetLines(earth, coast, { opacity: 0.95, width: 1.25 })),
        ...areas.map(points => ({ isSolid: true, opacity: 0.1, points, width: 0 })),
        ...hatching.filter(({ points: [from, to] }) => toDistance(from, to) > 3)
    ];
}

/** The Earth, with the curves of shade inside its lower right edge, and its air. */
function createEarth(): IScenery {
    const { center, radius } = earth;
    const shades = toSteps(0, 8, 1).map(index => {
        const from = -22 + 8.5 * index;
        const length = 126 - 17 * index;
        return {
            opacity: 0.5 - 0.045 * index,
            points: toSteps(0, 24, 1).map(step => toPointAround(center, radius - 2.5 - 3.6 * index, from + length * step / 24)),
            width: 0.95
        };
    });
    return {
        circles: [
            { ...center, isFilled: true, opacity: 1, radius, width: 2.2 },
            { ...center, isFilled: false, opacity: 0.5, radius: radius + 4.5, width: 1.1 },
            { ...center, isFilled: false, opacity: 0.24, radius: radius + 9, width: 0.9 }
        ],
        lines: [...createSurface(), ...createLand(), ...shades],
        stars: []
    };
}

/** Draws a satellite on an orbit of its own for each module, the first the lowest. Up to six modules share six orbits out; past that, each has one. */
export function createSatellitesParts(count: number): ReadonlyArray<IPart> {
    if (count === 0) {
        return [];
    }

    const orbits = placeOrbits(Math.max(starts.length, count)).map(createOrbit);
    return shares[count - 1]?.map(share => ({
        label: orbits[share.named].label,
        lines: share.orbits.flatMap(orbit => orbits[orbit].lines),
        shapes: share.orbits.flatMap(orbit => orbits[orbit].shapes ?? [])
    })) ?? orbits;
}

/** Draws satellites round the Earth: each of an app's modules flies at its own height, and Shrub is the Earth, over a sky of stars. */
export function createSatellites(): IDrawing {
    const { center, radius } = earth;
    return {
        core: {
            // doesn't show: the Earth does, behind the orbits that pass in front of it. This holds Shrub's label, and is what is pointed at
            disc: { ...center, isFilled: true, opacity: 0, radius, width: 0 },
            halo: []
        },
        createParts: createSatellitesParts,
        name: { x: 640, y: 598 },
        scenery: createEarth(),
        sky: createSky({ ...center, height: 254, share: 0.03, width: 262 })
    };
}
