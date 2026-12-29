import { ILayout } from "./layout";
import { IMapSize, IPoint, IStar } from "./stars";

/** Which way a label's text is set in its box: towards its star, or centred above or below it. */
export type LabelAlign = "center" | "left" | "right";

/** Defines a box on the map, by its top left corner. */
interface IBox extends IPoint {
    /** Its height, in px. */
    readonly height: number;
    /** Its width, in px. */
    readonly width: number;
}

/** Defines where a module's name goes on the map. */
export interface ILabel extends IBox {
    /** Which way its text is set. */
    readonly align: LabelAlign;
    /** The size of its text, in px. */
    readonly fontSize: number;
    /** Whether there is no room for it, so it waits for the pointer or the focus. */
    readonly isHidden: boolean;
}

/** Defines a place a name could go. */
interface IOption extends IBox {
    /** Which way its text would be set. */
    readonly align: LabelAlign;
    /** What it costs before what it covers is counted: less for a better place. */
    readonly cost: number;
}

/** What a name costs for each thing it covers, and for running off the map. */
const costs = { edge: 200, line: 2, name: 100, star: 50 };
/** The room left between two names. */
const nameGap: IPoint = { x: 4, y: 2 };

/** Whether two boxes overlap, or are closer than the gap given. */
function isOverlapping(first: IBox, second: IBox, gap: IPoint = { x: 0, y: 0 }): boolean {
    return first.x < second.x + second.width + gap.x && second.x < first.x + first.width + gap.x
        && first.y < second.y + second.height + gap.y && second.y < first.y + first.height + gap.y;
}

/** Whether a box comes too near the map's edge. */
function isOffMap({ height, width, x, y }: IBox, size: IMapSize): boolean {
    return x < 6 || x + width > size.width - 6 || y < 4 || y + height > size.height - 4;
}

/** The box around a star. */
function toStarBox({ radius, x, y }: IStar): IBox {
    return { height: radius * 2, width: radius * 2, x: x - radius, y: y - radius };
}

/** Points along the lines, 9 px apart or less, each an empty box: the more of them a name covers, the more of the lines it hides. */
function toLineBoxes({ lines }: ILayout): ReadonlyArray<IBox> {
    return lines.flatMap(({ points }) => points.slice(1).flatMap((to, index) => {
        const from = points[index];
        const count = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / 9));
        return Array.from({ length: count + 1 }, (_, step) => ({
            height: 0,
            width: 0,
            x: from.x + (to.x - from.x) * step / count,
            y: from.y + (to.y - from.y) * step / count
        }));
    }));
}

/** The places a name could go: above its star, below it, which a root's prefers, or to either side, the map's outer side first. */
function toOptions({ isRoot, radius, x, y }: IStar, height: number, width: number, size: IMapSize): ReadonlyArray<IOption> {
    const gap = radius + 5;
    const isOnLeft = x < size.width / 2;
    return [
        { align: "center", cost: isRoot ? 6 : 0, height, width, x: x - width / 2, y: y - gap - height },
        { align: "center", cost: isRoot ? 0 : 6, height, width, x: x - width / 2, y: y + gap },
        { align: "left", cost: isOnLeft ? 4 : 3, height, width, x: x + gap + 2, y: y - height / 2 },
        { align: "right", cost: isOnLeft ? 3 : 4, height, width, x: x - gap - 2 - width, y: y - height / 2 }
    ];
}

/** Places each module's name, by the module's name, where it covers the least, the shell's first and then from the top of the map down. `noted` names the modules with their status on a second line, under the name. */
export function placeLabels(layout: ILayout, size: IMapSize, noted: ReadonlySet<string>): ReadonlyMap<string, ILabel> {
    const stars = [...layout.stars.values()].sort((a, b) => Number(b.distance === 0) - Number(a.distance === 0) || a.y - b.y);
    const lineBoxes = toLineBoxes(layout);
    // a line that serves one module is a tip's
    const tipCount = layout.lines.filter(({ isDashed, serves }) => !isDashed && serves.length === 1).length;
    const fontSize = tipCount > 20 ? 12 : 13;

    const toCost = (option: IOption, star: IStar, shown: ReadonlyArray<ILabel>): number => option.cost
        + (isOffMap(option, size) ? costs.edge : 0)
        + costs.name * shown.filter(label => isOverlapping(option, label, nameGap)).length
        + costs.star * stars.filter(other => other !== star && isOverlapping(option, toStarBox(other))).length
        + costs.line * lineBoxes.filter(box => isOverlapping(option, box)).length;

    return stars.reduce<ReadonlyMap<string, ILabel>>((labels, star) => {
        const shown = [...labels.values()].filter(({ isHidden }) => !isHidden);
        // the text isn't drawn yet, so its width is a guess: a character is a little over half as wide as it is tall
        const width = star.name.length * fontSize * 0.57 + 8;
        const [best] = toOptions(star, noted.has(star.name) ? 30 : 15, width, size)
            .map(option => ({ ...option, cost: toCost(option, star, shown) }))
            .sort((a, b) => a.cost - b.cost);
        const { align, cost, height, x, y } = best;
        return new Map([...labels, [star.name, { align, fontSize, height, isHidden: cost >= costs.star, width, x, y }]]);
    }, new Map());
}
