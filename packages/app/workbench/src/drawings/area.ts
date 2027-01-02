import { ILine, IPoint } from "../models/drawing";

import { toTurn } from "./shapes";

/** Defines a place where a line goes in or out of an area. */
interface ICrossing extends IPoint {
    /** How far along the line it is, from `0` at its start to `1` at its end. */
    readonly along: number;
}

/** Where the straight line from one point to another crosses the outline of an area, in order. An outline runs all the way round, and needn't come back to its first point. */
function findCrossings(from: IPoint, to: IPoint, outline: ReadonlyArray<IPoint>): ReadonlyArray<ICrossing> {
    return outline
        .flatMap((start, index) => {
            const end = outline[(index + 1) % outline.length];
            const startTurn = toTurn(from, to, start);
            const endTurn = toTurn(from, to, end);
            // a corner that is right on the line counts as being on one side of it, so that a line through a corner crosses once
            if (startTurn > 0 === endTurn > 0) {
                return [];
            }

            const share = startTurn / (startTurn - endTurn);
            const x = start.x + share * (end.x - start.x);
            const y = start.y + share * (end.y - start.y);
            const along = ((x - from.x) * (to.x - from.x) + (y - from.y) * (to.y - from.y)) / ((to.x - from.x) ** 2 + (to.y - from.y) ** 2);
            return along > 0 && along <= 1 ? [{ along, x, y }] : [];
        })
        .sort((a, b) => a.along - b.along);
}

/** Whether a point is inside an area. */
export function isInside({ x, y }: IPoint, outline: ReadonlyArray<IPoint>): boolean {
    // a line from it to the right, however far, crosses the outline an odd number of times
    return outline.filter((start, index) => {
        const end = outline[(index + 1) % outline.length];
        return start.y > y !== end.y > y && x < start.x + (y - start.y) * (end.x - start.x) / (end.y - start.y);
    }).length % 2 === 1;
}

/** Cuts a line to what is inside an area: a line that goes out and comes back is two. */
export function cutLine(line: ILine, outline: ReadonlyArray<IPoint>): ReadonlyArray<ILine> {
    const { points } = line;
    const crossings = points.slice(1).map((to, index) => findCrossings(points[index], to, outline).map(({ x, y }) => ({ x, y })));
    // the points between one crossing and the next, by turns inside the area and outside it
    const runs = points.slice(1).reduce<ReadonlyArray<ReadonlyArray<IPoint>>>((cut, point, index) => {
        const split = crossings[index].reduce((pieces, crossing) => [...pieces.slice(0, -1), [...pieces[pieces.length - 1], crossing], [crossing]], cut);
        return [...split.slice(0, -1), [...split[split.length - 1], point]];
    }, [[points[0]]]);
    const first = isInside(points[0], outline) ? 0 : 1;
    return runs.filter((_, index) => index % 2 === first).map(run => ({ ...line, points: run }));
}

/** Cuts an area to what is inside another, whose outline runs clockwise and has no hollows. What is left is one outline, whose pieces, if it has more than one, are joined along the edge of the other. */
export function cutArea(area: ReadonlyArray<IPoint>, outline: ReadonlyArray<IPoint>): ReadonlyArray<IPoint> {
    return outline.reduce((left, from, side) => {
        const to = outline[(side + 1) % outline.length];
        return left.flatMap((point, index) => {
            const next = left[(index + 1) % left.length];
            const turn = toTurn(from, to, point);
            const nextTurn = toTurn(from, to, next);
            const kept = turn >= 0 ? [point] : [];
            if (turn >= 0 === nextTurn >= 0) {
                return kept;
            }

            const share = turn / (turn - nextTurn);
            return [...kept, { x: point.x + share * (next.x - point.x), y: point.y + share * (next.y - point.y) }];
        });
    }, area);
}
