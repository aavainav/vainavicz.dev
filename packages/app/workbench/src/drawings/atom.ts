import { ICircle, ICore, IDrawing, ILabel, ILine, IPart, IPoint, IScenery } from "./drawing";
import { toRadians, toSteps } from "./numbers";
import { createSky } from "./sky";

/** Defines the size of an orbit, an oval round the nucleus. */
interface IOrbitSize {
    /** Half its length. */
    readonly long: number;
    /** Half its width. */
    readonly short: number;
}

/** Defines a dot of the trail behind an electron. */
interface ITrailDot {
    /** How far behind the electron it is, in degrees round the orbit. */
    readonly behind: number;
    /** How strongly it is drawn. */
    readonly opacity: number;
    /** Its radius. */
    readonly radius: number;
}

const center: IPoint = { x: 640, y: 284 };
const orbit: IOrbitSize = { long: 228, short: 68 };
/** The fine second line inside each orbit. */
const innerOrbit: IOrbitSize = { long: 219, short: 61 };
/** How far each of the faint orbits behind the parts is turned, in degrees. They are there however many modules there are. */
const faintTilts = toSteps(0, 150, 30);
/** How far each orbit is turned for four and five modules, in degrees, which keeps them on the faint ones. Any other number is spaced evenly. */
const unevenTilts: ReadonlyMap<number, ReadonlyArray<number>> = new Map([
    [4, [0, 30, 90, 120]],
    [5, [30, 60, 120, 150, 180]]
]);
/** The trail behind each electron, the nearest dot first. */
const trail: ReadonlyArray<ITrailDot> = [
    { behind: 13, opacity: 0.9, radius: 3.2 },
    { behind: 21, opacity: 0.7, radius: 2.6 },
    { behind: 28, opacity: 0.5, radius: 2.1 },
    { behind: 34, opacity: 0.36, radius: 1.7 },
    { behind: 39.5, opacity: 0.25, radius: 1.3 }
];

/** The point at an angle, in degrees, on a circle round the nucleus. */
function toPoint(radius: number, angle: number): IPoint {
    return { x: center.x + radius * Math.cos(toRadians(angle)), y: center.y + radius * Math.sin(toRadians(angle)) };
}

/** The point some way round an orbit that is turned by `tilt`, both in degrees. `0` and `180` are its two ends. */
function toOrbitPoint({ long, short }: IOrbitSize, tilt: number, angle: number): IPoint {
    const along = long * Math.cos(toRadians(angle));
    const aside = short * Math.sin(toRadians(angle));
    const turn = toRadians(tilt);
    return {
        x: center.x + along * Math.cos(turn) - aside * Math.sin(turn),
        y: center.y + along * Math.sin(turn) + aside * Math.cos(turn)
    };
}

/** The points of a whole orbit, from the end its electron is at and back to it. */
function toOrbitPoints(size: IOrbitSize, tilt: number, start: number): ReadonlyArray<IPoint> {
    return toSteps(start, start + 360, 2).map(angle => toOrbitPoint(size, tilt, angle));
}

/** A solid dot: a circle whose line is thick enough to reach its middle, so it takes the colour of the line. */
function toDot({ x, y }: IPoint, radius: number, opacity: number): ICircle {
    return { isFilled: false, opacity, radius: radius / 2, width: radius, x, y };
}

/** An electron, in a ring of its own, with its trail behind it. It clears the orbits around it. */
function createElectron(tilt: number, start: number): ReadonlyArray<ICircle> {
    const middle = toOrbitPoint(orbit, tilt, start);
    return [
        ...trail.map(({ behind, opacity, radius }) => toDot(toOrbitPoint(orbit, tilt, start - behind), radius, opacity)),
        { ...middle, isFilled: true, opacity: 1, radius: 15, width: 0 },
        { ...middle, isFilled: false, opacity: 0.6, radius: 11.5, width: 1.1 },
        toDot(middle, 6.5, 1)
    ];
}

/** Where the name of the electron at an angle goes, in degrees: just outside its orbit, growing away from the atom. */
function placeLabel(angle: number, count: number): ILabel {
    const across = Math.cos(toRadians(angle));
    const isAboveOrBelow = Math.abs(across) <= 0.15;
    // past six, names near the top and the bottom are close enough together to need the whole of their own side
    const side = count > faintTilts.length ? Math.sign(across) * 0.5 : across * 0.46;
    return { side: isAboveOrBelow ? 0 : side, x: center.x + 251 * across, y: center.y + 255 * Math.sin(toRadians(angle)) };
}

/** The faint orbits, two rings and a dial of short marks, all behind the parts. */
function createScenery(): IScenery {
    const orbits: ReadonlyArray<ILine> = faintTilts.map(tilt => ({ opacity: 0.2, points: toOrbitPoints(orbit, tilt, 0), width: 1.1 }));
    // between the ends of the faint orbits, which leaves room for the names up to six modules
    const marks: ReadonlyArray<ILine> = toSteps(0, 354, 6).filter(angle => angle % 30 > 8 && angle % 30 < 22).map(angle => ({
        opacity: 0.32,
        points: [toPoint(246, angle), toPoint(251, angle)],
        width: 1
    }));

    return {
        circles: [
            { ...center, isFilled: false, opacity: 0.13, radius: 118, width: 1 },
            { ...center, isFilled: false, opacity: 0.1, radius: 172, width: 1 }
        ],
        lines: [...orbits, ...marks],
        stars: []
    };
}

/** Shrub, as the nucleus: a disc inside a ring of beads. */
function createCore(): ICore {
    return {
        disc: { ...center, isFilled: true, opacity: 1, radius: 44, width: 2 },
        halo: [
            { ...center, isFilled: true, opacity: 1, radius: 60, width: 0 },
            ...toSteps(0, 17, 1).map(index => ({ ...toPoint(52, 20 * index), isFilled: true, opacity: 1, radius: index % 2 === 0 ? 5 : 6.6, width: 1.4 }))
        ]
    };
}

/** Draws an atom's orbits, one for each module, with an electron at one end of each. Their ends are taken in turn, which spreads the electrons all the way round. */
export function createAtomParts(count: number): ReadonlyArray<IPart> {
    const tilts = unevenTilts.get(count) ?? toSteps(0, count - 1, 1).map(index => 180 * index / count);
    return tilts.map((tilt, index) => {
        const start = index % 2 === 0 ? 0 : 180;
        return {
            circles: createElectron(tilt, start),
            label: placeLabel(tilt + start, count),
            lines: [
                { opacity: 1, points: toOrbitPoints(orbit, tilt, start), width: 1.7 },
                { opacity: 0.38, points: toOrbitPoints(innerOrbit, tilt, start), width: 0.9 }
            ]
        };
    });
}

/** Draws an atom: its orbits are an app's modules, with Shrub as the nucleus, and a sky of stars behind it. */
export function createAtom(): IDrawing {
    return {
        core: createCore(),
        createParts: createAtomParts,
        name: { x: 640, y: 588 },
        scenery: createScenery(),
        sky: createSky({ ...center, height: 244, share: 0.12, width: 244 })
    };
}
