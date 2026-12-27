/** Defines a place in the drawing. */
export interface IPoint {
    /** How far across it is. */
    readonly x: number;
    /** How far down it is. */
    readonly y: number;
}

/** How far apart two places are. */
export function toDistance(from: IPoint, to: IPoint): number {
    return Math.hypot(to.x - from.x, to.y - from.y);
}

/** Holds a line from star to star, and how far along it each one is, so any part of it can be drawn. */
export class Route {
    /** How far along the line each point is, as a fraction of its length. */
    readonly fractions: ReadonlyArray<number>;
    /** How long the line is. */
    readonly length: number;

    constructor(
        readonly points: ReadonlyArray<IPoint>) {
        const distances = points.slice(1).reduce((sums, point, index) => [...sums, sums[index] + toDistance(points[index], point)], [0]);
        this.length = distances[distances.length - 1];
        this.fractions = distances.map(distance => distance / this.length);
    }

    /** The place a fraction of the way along the line. */
    toPoint(fraction: number): IPoint {
        const next = Math.max(1, this.fractions.findIndex(each => each >= fraction));
        const from = this.points[next - 1];
        const to = this.points[next];
        const part = (fraction - this.fractions[next - 1]) / (this.fractions[next] - this.fractions[next - 1]);
        return { x: from.x + (to.x - from.x) * part, y: from.y + (to.y - from.y) * part };
    }
}
