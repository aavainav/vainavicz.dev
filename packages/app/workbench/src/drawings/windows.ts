import { IBox } from "../models/box";
import { ICircle, IDrawing, ILabel, ILine, IPart, IPoint } from "../models/drawing";

import { toRadians, toSteps } from "./numbers";
import { moveTo, toDot, toGap, toPointAround } from "./shapes";
import { createSky } from "./sky";

/** Defines how large the windows are drawn, which depends on how many there are. */
interface ISize {
    /** Half a window's height. */
    readonly height: number;
    /** What the title bar, its buttons and the bottom line are multiplied by. */
    readonly scale: number;
    /** What a symbol is multiplied by. */
    readonly symbol: number;
    /** Half a window's width. */
    readonly width: number;
}

/** Defines a bead on a wire. */
interface IBead {
    /** Its radius. */
    readonly radius: number;
    /** How far along the wire it is, from Shrub's middle at `0` to the window's at `1`. */
    readonly share: number;
}

/** Defines an oval that windows are placed on. */
interface IRing {
    /** Half its height. */
    readonly height: number;
    /** Half its width. */
    readonly width: number;
}

const center: IPoint = { x: 640, y: 280 };
const name: IPoint = { x: 640, y: 588 };
/** Where the windows are from the middle, for one to six of them. */
const places: ReadonlyArray<ReadonlyArray<IPoint>> = [
    [{ x: 0, y: -180 }],
    [{ x: -226, y: 0 }, { x: 226, y: 0 }],
    [{ x: -206, y: -118 }, { x: 206, y: -118 }, { x: 0, y: 172 }],
    [{ x: -206, y: -118 }, { x: 206, y: -118 }, { x: 206, y: 118 }, { x: -206, y: 118 }],
    [{ x: -150, y: -178 }, { x: 150, y: -178 }, { x: 262, y: 40 }, { x: 0, y: 182 }, { x: -262, y: 40 }],
    [{ x: -134, y: -184 }, { x: 134, y: -184 }, { x: 270, y: 0 }, { x: 134, y: 184 }, { x: -134, y: 184 }, { x: -270, y: 0 }]
];
/** The size of the windows when there are one, three or four of them, and when there are five or six, which is also the size of Shrub's. */
const large: ISize = { height: 61, scale: 1, symbol: 1.15, width: 86 };
const small: ISize = { height: 52, scale: 1, symbol: 0.92, width: 73 };
/** How large the windows are, for one to six of them. */
const sizes: ReadonlyArray<ISize> = [large, { height: 69, scale: 1, symbol: 1.334, width: 98 }, large, large, small, small];
/** The two ovals that more than six windows are on. */
const inner: IRing = { height: 164, width: 223 };
const outer: IRing = { height: 236, width: 315 };
/** The beads on each wire up to six windows. */
const beads: ReadonlyArray<IBead> = [{ radius: 1.7, share: 0.4 }, { radius: 2.2, share: 0.46 }, { radius: 2.8, share: 0.52 }];
/** How far past the edge of Shrub's window each of the beads is with more than six. */
const beadSteps = [9, 18, 28];
/** The space between a window and the middle of its name. */
const nameGap = 15;
/** Half the size of the space a name is given: enough for fifteen letters or so. */
const nameHeight = 8;
const nameWidth = 55;
/** The symbols, in the order they are used, each with the small lines round it: code, blocks, a list, a tree, a wave and text. */
const symbols: ReadonlyArray<ReadonlyArray<ICircle | ILine>> = [createCode(), createBlocks(), createList(), createTree(), createWave(), createText()];

/** A line through points, each given as how far across and down it is. */
function toLine(width: number, opacity: number, ...points: ReadonlyArray<readonly [number, number]>): ILine {
    return { opacity, points: points.map(([x, y]) => ({ x, y })), width };
}

/** The outline of a box with round corners. */
function toOutline({ height, width, x, y }: IBox, corner: number): ReadonlyArray<IPoint> {
    const corners: ReadonlyArray<IPoint> = [{ x: 1, y: 1 }, { x: -1, y: 1 }, { x: -1, y: -1 }, { x: 1, y: -1 }];
    const points = corners.flatMap((side, index) => {
        const middle: IPoint = { x: x + side.x * (width - corner), y: y + side.y * (height - corner) };
        return toSteps(0, 90, 15).map(angle => toPointAround(middle, corner, 90 * index + angle));
    });
    return [...points, points[0]];
}

/** A piece of code: a tag's brackets and slash. */
function createCode(): ReadonlyArray<ILine> {
    const ends = [-9, 0, 9].flatMap(y => {
        const start = y === 0 ? 41 : 38;
        return [toLine(1.2, 0.5, [-46, y], [-start, y]), toLine(1.2, 0.5, [start, y], [46, y])];
    });
    return [toLine(1.9, 1, [-17, -11], [-28, 0], [-17, 11]), toLine(1.9, 1, [17, -11], [28, 0], [17, 11]), toLine(1.9, 1, [5, -14], [-5, 14]), ...ends];
}

/** Four blocks, between lines of text. */
function createBlocks(): ReadonlyArray<ILine> {
    const blocks = [-9, 9].flatMap(y => [-10.5, 10.5].map(x => ({ opacity: 1, points: toOutline({ height: 6, width: 7.5, x, y }, 2.5), width: 1.8 })));
    const lines = [[-13, -32, 46], [-5, -35, 43], [3, -32, 46], [11, -37, 40]].flatMap(([y, left, right], index) => {
        const opacity = index % 2 === 0 ? 0.55 : 0.4;
        return [toLine(1.2, opacity, [-46, y], [left, y]), toLine(1.2, opacity, [32, y], [right, y])];
    });
    return [...blocks, ...lines];
}

/** A list of three, each shorter than the one before. */
function createList(): ReadonlyArray<ICircle | ILine> {
    return [[-11, 26], [0, 9.36], [11, -7.28]].flatMap(([y, end]) => [
        toLine(2.6, 1, [-26, y], [end, y]),
        { isFilled: false, opacity: 0.7, radius: 2.6, width: 1.2, x: -36, y },
        toLine(0.9, 0.35, [-26, y + 4.5], [26, y + 4.5])
    ]);
}

/** A tree: one node joined to two, and those to four more. */
function createTree(): ReadonlyArray<ICircle | ILine> {
    const nodes = [[-20, 0], [20, -13], [20, 13]].map(([x, y]) => ({ isFilled: true, opacity: 1, radius: 5, width: 1.8, x, y }));
    const leaves = [[-41, 0], [41, -20], [41, -6], [41, 6], [41, 20]].map(([x, y]) => ({ isFilled: false, opacity: 0.5, radius: 2.4, width: 1, x, y }));
    return [
        toLine(1.7, 1, [-20, 0], [20, -13]),
        toLine(1.7, 1, [-20, 0], [20, 13]),
        ...nodes,
        toLine(1.2, 0.5, [-25, 0], [-38, 0]),
        ...leaves,
        ...[[-13, -20], [-13, -6], [13, 6], [13, 20]].map(([from, to]) => toLine(1, 0.45, [25.5, from], [38.5, to]))
    ];
}

/** Two waves along a line with a scale. */
function createWave(): ReadonlyArray<ILine> {
    const toWave = (height: number, start: number): ReadonlyArray<IPoint> => toSteps(0, 60, 1).map(step => ({
        x: -32 + 64 * step / 60,
        y: -height * Math.sin(toRadians(12 * step) + start) * Math.sin(toRadians(3 * step))
    }));
    return [
        { opacity: 1, points: toWave(14, 0), width: 1.9 },
        toLine(0.9, 0.35, [-40, 0], [40, 0]),
        ...toSteps(-40, 40, 8).map(x => toLine(0.9, 0.4, [x, -1.8], [x, 1.8])),
        { opacity: 0.45, points: toWave(8, 0.9), width: 1 }
    ];
}

/** Lines of text, with their numbers. */
function createText(): ReadonlyArray<ILine> {
    return [
        ...[[-12, -24, 6], [0, -12, 20], [12, -12, 8]].map(([y, start, end]) => toLine(1.9, 1, [start, y], [end, y])),
        ...[-12, -4, 4, 12].map(y => toLine(1.1, 0.45, [-42, y], [-37, y])),
        ...[[-4, -24, -8], [-4, 0, 18], [4, -24, 2]].map(([y, start, end]) => toLine(1.1, 0.45, [start, y], [end, y]))
    ];
}

/** An empty window, with its middle at 0: its title bar, with three buttons, and a line at the bottom. */
function createFrame({ height, scale, width }: ISize): ReadonlyArray<ICircle | ILine> {
    const bar = -height + 17 * scale;
    const edge = width - 11 * scale;
    const bottom = height - 11 * scale;
    return [
        { isFilled: true, opacity: 1, points: toOutline({ height, width, x: 0, y: 0 }, 8 * scale), width: 1.7 },
        toLine(1.2, 0.6, [-width, bar], [width, bar]),
        ...[0, 1, 2].map(index => ({ isFilled: false, opacity: 0.85, radius: 2 * scale, width: 1.1, x: -edge + 8 * scale * index, y: -height + 8.5 * scale })),
        toLine(1.1, 0.45, [-edge, bottom], [-edge + 0.4 * width, bottom]),
        toLine(1.1, 0.45, [edge - 0.18 * width, bottom], [edge, bottom])
    ];
}

/** How large the windows are for a number of them. Past six they shrink, a little faster than would keep the space they cover the same, as their names don't. */
function toSize(count: number): ISize {
    if (count <= sizes.length) {
        return sizes[count - 1];
    }

    const scale = (sizes.length / count) ** 0.65;
    return { height: small.height * scale, scale, symbol: small.symbol * scale, width: small.width * scale };
}

/** Where a window's name goes: under it. */
function placeLabel({ x, y }: IPoint, { height }: ISize): ILabel {
    return { side: 0, x, y: y + height + nameGap };
}

/** The least space there is round any of the windows and their names. */
function toRoom(middles: ReadonlyArray<IPoint>, size: ISize): number {
    // Shrub's window, the app's name, and the top edge of the drawing
    const blocked: ReadonlyArray<IBox> = [{ ...center, height: small.height, width: small.width }, { ...name, height: 22, width: 90 }, { height: 6, width: 640, x: 640, y: 0 }];
    const boxes = middles.map(middle => {
        const { x, y } = placeLabel(middle, size);
        return [{ ...middle, height: size.height, width: size.width }, { height: nameHeight, width: nameWidth, x, y }];
    });
    return Math.min(...boxes.flatMap((pair, index) => {
        const others = [...blocked, ...boxes.slice(0, index).flat()];
        return pair.flatMap(box => others.map(other => toGap(box, other)));
    }));
}

/** Places more than six windows, evenly round Shrub and on the inner and the outer oval by turns, so that no wire goes behind another window. The inner ones come first. */
function placeWindows(count: number): ReadonlyArray<IPoint> {
    const step = 360 / count;
    const place = (index: number, turn: number): IPoint => {
        const { height, width } = index % 2 === 0 ? outer : inner;
        const angle = toRadians(90 + (index + turn) * step);
        return { x: center.x + width * Math.cos(angle), y: center.y + height * Math.sin(angle) };
    };

    // turned to whichever of eight positions leaves the most room
    const size = toSize(count);
    const choices = toSteps(0, 1.75, 0.25).map(turn => {
        const middles = [...toSteps(1, count - 1, 2), ...toSteps(0, count - 1, 2)].map(index => place(index, turn));
        return { middles, room: toRoom(middles, size) };
    });
    return choices.reduce((best, choice) => choice.room > best.room ? choice : best).middles;
}

/** The share of the way from the middle of a window to a point, given as how far across and down it is, at which the window ends. */
function toEdge({ x, y }: IPoint, { height, width }: ISize): number {
    return 1 / Math.max(Math.abs(x) / width, Math.abs(y) / height);
}

/** The wire to a window, from the middle of Shrub's to the window's edge, so that it doesn't show through the window as it fades. */
function createWire(middle: IPoint, size: ISize): ILine {
    const offset: IPoint = { x: middle.x - center.x, y: middle.y - center.y };
    const share = 1 - toEdge(offset, size);
    return { opacity: 0.8, points: [center, { x: center.x + share * offset.x, y: center.y + share * offset.y }], width: 1.4 };
}

/** The beads on the wire to a window. */
function createBeads({ x, y }: IPoint, count: number): ReadonlyArray<ICircle> {
    const offset: IPoint = { x: x - center.x, y: y - center.y };
    // past six, some wires are too short for the shares, so the beads start where the wire leaves Shrub's window
    const start = toEdge(offset, small);
    return beads.map(({ radius, share }, index) => {
        const along = count <= places.length ? share : start + beadSteps[index] / Math.hypot(offset.x, offset.y);
        return toDot({ x: center.x + along * offset.x, y: center.y + along * offset.y }, radius, 1);
    });
}

/** Draws a window for each module, wired to Shrub. The six symbols are used in turn. */
export function createWindowsParts(count: number): ReadonlyArray<IPart> {
    if (count === 0) {
        return [];
    }

    const size = toSize(count);
    const middles = places[count - 1]?.map(({ x, y }) => ({ x: center.x + x, y: center.y + y })) ?? placeWindows(count);
    return middles.map((middle, index) => ({
        label: placeLabel(middle, size),
        lines: [createWire(middle, size)],
        shapes: [
            ...createBeads(middle, count),
            ...createFrame(size).map(shape => moveTo(shape, middle)),
            // a little under the middle, to be in the middle of what is under the title bar
            ...symbols[index % symbols.length].map(shape => moveTo(shape, { x: middle.x, y: middle.y + 5 * size.scale }, size.symbol))
        ]
    }));
}

/** Draws windows of code: an app's modules, each with a symbol of its own, wired to Shrub's window in the middle, over a sky of stars. */
export function createWindows(): IDrawing {
    return {
        core: {
            // only holds Shrub's label, so it has no line: its window is what shows
            disc: { isFilled: true, opacity: 1, radius: 44, width: 0, x: center.x, y: center.y + 8 },
            halo: [],
            shapes: createFrame(small).map(shape => moveTo(shape, center))
        },
        createParts: createWindowsParts,
        name,
        scenery: { circles: [], lines: [], stars: [] },
        sky: createSky({ ...center, height: 270, share: 0.06, width: 372 })
    };
}
