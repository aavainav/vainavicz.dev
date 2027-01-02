import { ILine, IPoint } from "../models/drawing";

import { toDistance, toTurn } from "./shapes";

/** The shortest piece of a line that counts; any shorter is only rounding. */
const shortest = 1e-6;

/** Where the straight line from one point to another crosses the outline of an area, in order. */
function findCrossings(from: IPoint, to: IPoint, outline: ReadonlyArray<IPoint>): ReadonlyArray<IPoint> {
    const turns = outline.map(point => toTurn(from, to, point));
    return outline
        .flatMap((start, index) => {
            const next = (index + 1) % outline.length;
            if (turns[index] > 0 === turns[next] > 0) {
                return [];
            }

            const share = turns[index] / (turns[index] - turns[next]);
            return [{ x: start.x + share * (outline[next].x - start.x), y: start.y + share * (outline[next].y - start.y) }];
        })
        .map(({ x, y }) => ({ along: ((x - from.x) * (to.x - from.x) + (y - from.y) * (to.y - from.y)) / toDistance(from, to) ** 2, x, y }))
        .filter(({ along }) => along > 0 && along < 1)
        .sort((a, b) => a.along - b.along)
        .map(({ x, y }) => ({ x, y }));
}

/** Whether a point is inside an area. The outline of an area runs all the way round, and needn't come back to its first point. */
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
    const [left, right] = [Math.min(...outline.map(({ x }) => x)), Math.max(...outline.map(({ x }) => x))];
    const [top, bottom] = [Math.min(...outline.map(({ y }) => y)), Math.max(...outline.map(({ y }) => y))];
    const runs = points.slice(1).reduce<ReadonlyArray<ReadonlyArray<IPoint>>>((kept, to, index) => {
        const from = points[index];
        // most of a long line is nowhere near the area, and is quick to pass over
        if (Math.max(from.x, to.x) < left || Math.min(from.x, to.x) > right || Math.max(from.y, to.y) < top || Math.min(from.y, to.y) > bottom) {
            return kept;
        }

        const stops = [from, ...findCrossings(from, to, outline), to];
        return stops.slice(1).reduce((joined, end, place) => {
            const start = stops[place];
            // no piece crosses the outline, so all of it is on the same side as its middle
            if (toDistance(start, end) < shortest || !isInside({ x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 }, outline)) {
                return joined;
            }

            const last = joined[joined.length - 1];
            return last && toDistance(last[last.length - 1], start) < shortest ? [...joined.slice(0, -1), [...last, end]] : [...joined, [start, end]];
        }, kept);
    }, []);
    return runs.map(run => ({ ...line, points: run }));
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
