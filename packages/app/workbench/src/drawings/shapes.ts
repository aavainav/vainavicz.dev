import { IBox } from "../models/box";
import { ICircle, ILine, IPoint } from "../models/drawing";

import { toRadians } from "./numbers";

/** The point at an angle, in degrees, on a circle round another point. `0` is to its right, and `90` below it. */
export function toPointAround({ x, y }: IPoint, radius: number, angle: number): IPoint {
    return { x: x + radius * Math.cos(toRadians(angle)), y: y + radius * Math.sin(toRadians(angle)) };
}

/** How far apart two points are. */
export function toDistance(first: IPoint, second: IPoint): number {
    return Math.hypot(first.x - second.x, first.y - second.y);
}

/** A solid dot: a circle whose line is thick enough to reach its middle, so it takes the colour of the line. */
export function toDot({ x, y }: IPoint, radius: number, opacity: number): ICircle {
    return { isFilled: false, opacity, radius: radius / 2, width: radius, x, y };
}

/** Moves a shape drawn round 0 to be round a point, and scales it if asked to; its lines stay as thick. */
export function moveTo<T extends ICircle | ILine>(shape: T, { x, y }: IPoint, scale: number = 1): T {
    return "points" in shape
        ? { ...shape, points: shape.points.map(point => ({ x: x + point.x * scale, y: y + point.y * scale })) }
        : { ...shape, radius: shape.radius * scale, x: x + shape.x * scale, y: y + shape.y * scale };
}

/** Turns a point about another, by an angle in degrees: more than 0 is clockwise. */
export function turnPoint({ x, y }: IPoint, center: IPoint, angle: number): IPoint {
    const cos = Math.cos(toRadians(angle));
    const sin = Math.sin(toRadians(angle));
    return {
        x: center.x + (x - center.x) * cos - (y - center.y) * sin,
        y: center.y + (x - center.x) * sin + (y - center.y) * cos
    };
}

/** How far apart two boxes are, across or down, whichever is more; less than 0 if they overlap. */
export function toGap(first: IBox, second: IBox): number {
    return Math.max(Math.abs(first.x - second.x) - first.width - second.width, Math.abs(first.y - second.y) - first.height - second.height);
}

/** Which side of the line from one point to another a third is on: more than 0 is its right, for someone going along it. */
export function toTurn(from: IPoint, to: IPoint, point: IPoint): number {
    return (to.x - from.x) * (point.y - from.y) - (to.y - from.y) * (point.x - from.x);
}
