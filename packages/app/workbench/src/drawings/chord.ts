import { ICircle, IDrawing, ILabel, ILine, IPart, IPoint } from "../models/drawing";

import { toSteps } from "./numbers";
import { toDot } from "./shapes";
import { createSky } from "./sky";

/** Defines where a wave has its dot. */
interface IPeak {
    /** How far along the string it is, from `0` to `1`. */
    readonly along: number;
    /** Which side of the string it is on: `1` above it and `-1` below. */
    readonly side: number;
}

/** Defines one of the lines a wave is drawn with. */
interface IStroke {
    /** How far the wave reaches from the string, at the middle of it. */
    readonly height: number;
    /** How strongly it is drawn. */
    readonly opacity: number;
    /** How thick it is. */
    readonly width: number;
}

const center: IPoint = { x: 640, y: 286 };
/** Half the string's length. */
const reach = 310;
const main: IStroke = { height: 204, opacity: 1, width: 2 };
/** The quieter lines inside a wave, the nearest to it first. */
const echoes: ReadonlyArray<IStroke> = [
    { height: 174, opacity: 0.55, width: 1 },
    { height: 144, opacity: 0.38, width: 1 },
    { height: 114, opacity: 0.25, width: 1 }
];
/** Where the dots are, for one to six waves. */
const places: ReadonlyArray<ReadonlyArray<IPeak>> = [
    [{ along: 0.5, side: 1 }],
    [{ along: 0.38, side: 1 }, { along: 0.62, side: -1 }],
    [{ along: 0.36, side: 1 }, { along: 0.5, side: -1 }, { along: 0.64, side: 1 }],
    [{ along: 0.34, side: 1 }, { along: 0.34, side: -1 }, { along: 0.66, side: 1 }, { along: 0.66, side: -1 }],
    [{ along: 0.31, side: 1 }, { along: 0.31, side: -1 }, { along: 0.5, side: 1 }, { along: 0.69, side: 1 }, { along: 0.69, side: -1 }],
    [{ along: 0.31, side: 1 }, { along: 0.31, side: -1 }, { along: 0.5, side: 1 }, { along: 0.5, side: -1 }, { along: 0.69, side: 1 }, { along: 0.69, side: -1 }]
];
/** How far along the string each point of a wave is. */
const steps = toSteps(0, 240, 1).map(step => step / 240);
/** What shapes the swell of the waves: above `1`, they rise gently from the ends of the string. */
const swellPower = 1.15;
/** The space between a dot and the middle of its name. */
const nameGap = 21;
/** The least space there is between the middles of two names, one above the other. */
const nameHeight = 17;

/** How much of its height a wave can reach some way along the string: none at the ends, and all of it in the middle. */
function toSwell(along: number): number {
    return Math.sin(Math.PI * along) ** swellPower;
}

/** The point some way along the string, and some way above it, or below it if less than 0. */
function toStringPoint(along: number, height: number): IPoint {
    return { x: center.x + reach * (2 * along - 1), y: center.y - height };
}

/** The points of a wave, which reaches as far as the swell lets it where its dot goes. The first has half a wave on the string, and each has half a wave more than the one before. */
function toWave(index: number, { along, side }: IPeak, height: number): ReadonlyArray<IPoint> {
    const turns = Math.PI * (index + 1);
    return steps.map(step => toStringPoint(step, side * height * toSwell(step) * Math.cos(turns * (step - along))));
}

/** Where a wave's dot goes. */
function toPeakPoint(index: number, peak: IPeak, count: number): IPoint {
    // at the edge of the waves, which spaces the dots evenly
    if (count > places.length) {
        return toStringPoint(peak.along, peak.side * main.height * toSwell(peak.along));
    }

    // at the top of the crest, which the swell moves a little towards the middle of the string
    const { x } = toStringPoint(peak.along, 0);
    return toWave(index, peak, main.height)
        .filter(point => Math.abs(point.x - x) < 26)
        .reduce((best, point) => peak.side * (best.y - point.y) > 0 ? point : best);
}

/** Where the dots are for any number of waves. Past six they are spread evenly along each side of the string, from the left, above and below by turns. */
function toPeaks(count: number): ReadonlyArray<IPeak> {
    return places[count - 1] ?? toSteps(0, count - 1, 1).map(index => {
        const isAbove = index % 2 === 0;
        const beside = isAbove ? Math.ceil(count / 2) : Math.floor(count / 2);
        return { along: (Math.floor(index / 2) + 1) / (beside + 1), side: isAbove ? 1 : -1 };
    });
}

/** Where the name of a dot goes past six waves, if nothing is in its way: straight out from the edge of the waves, however that slopes there. */
function toNamePoint({ along, side }: IPeak): IPoint {
    const slope = main.height * swellPower * Math.PI * Math.sin(Math.PI * along) ** (swellPower - 1) * Math.cos(Math.PI * along) / (2 * reach);
    const out = nameGap / Math.hypot(slope, 1);
    const { x, y } = toStringPoint(along, side * (main.height * toSwell(along) + out));
    return { x: x - slope * out, y };
}

/** Places the name of a wave. Past six, the names grow away from the middle, each far enough from the string to clear the ones nearer its ends. */
function placeLabel(index: number, peaks: ReadonlyArray<IPeak>): ILabel {
    const peak = peaks[index];
    if (peaks.length <= places.length) {
        const { x, y } = toPeakPoint(index, peak, peaks.length);
        return { side: 0, x, y: y - peak.side * nameGap };
    }

    // both halves of the string are the same, so the names nearer the end on its left count for either
    const fromEnd = Math.min(peak.along, 1 - peak.along);
    const before = peaks.filter(({ along, side }) => side === peak.side && along < fromEnd - 0.001);
    const toDistance = (other: IPeak): number => Math.abs(toNamePoint(other).y - center.y);
    const distance = Math.max(toDistance(peak), ...before.map(other => toDistance(other) + nameHeight));
    return { side: Math.sign(peak.along - 0.5) / 2, x: toNamePoint(peak).x, y: center.y - peak.side * distance };
}

/** The echoes inside a wave: three for each of the first six, then one fewer for each wave until there are none, so that many waves don't crowd each other. */
function toEchoes(index: number): ReadonlyArray<IStroke> {
    return echoes.slice(0, Math.max(0, echoes.length + places.length - 1 - index));
}

/** A dot, with a little room round it. */
function createDot(point: IPoint): ReadonlyArray<ICircle> {
    return [{ ...point, isFilled: true, opacity: 1, radius: 12, width: 0 }, toDot(point, 6.5, 1)];
}

/** Draws a wave for each module on one string, each of a higher pitch than the one before, with a faint wash of its colour and quieter echoes inside it, and a dot on one of its crests. */
export function createChordParts(count: number): ReadonlyArray<IPart> {
    const peaks = toPeaks(count);
    return peaks.map((peak, index) => {
        const wave = toWave(index, peak, main.height);
        const wash: ILine = { isSolid: true, opacity: 0.07, points: wave, width: 0 };
        return {
            label: placeLabel(index, peaks),
            lines: [
                wash,
                { opacity: main.opacity, points: wave, width: main.width },
                ...toEchoes(index).map(({ height, opacity, width }) => ({ opacity, points: toWave(index, peak, height), width }))
            ],
            shapes: createDot(toPeakPoint(index, peak, count))
        };
    });
}

/** Draws a chord held on one string: its waves are an app's modules, with Shrub in the middle, over a sky of stars. */
export function createChord(): IDrawing {
    return {
        core: {
            disc: { ...center, isFilled: true, opacity: 1, radius: 46, width: 1.8 },
            halo: []
        },
        createParts: createChordParts,
        name: { x: 640, y: 588 },
        scenery: {
            circles: [],
            lines: [{ opacity: 0.3, points: [toStringPoint(0, 0), toStringPoint(1, 0)], width: 1 }],
            stars: []
        },
        sky: createSky({ ...center, height: 232, share: 0.06, width: 330 })
    };
}
