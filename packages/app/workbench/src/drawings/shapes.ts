import { ICircle, IPoint } from "../models/drawing";

import { toRadians } from "./numbers";

/** The point at an angle, in degrees, on a circle round another point. `0` is to its right, and `90` below it. */
export function toPointAround({ x, y }: IPoint, radius: number, angle: number): IPoint {
    return { x: x + radius * Math.cos(toRadians(angle)), y: y + radius * Math.sin(toRadians(angle)) };
}

/** A solid dot: a circle whose line is thick enough to reach its middle, so it takes the colour of the line. */
export function toDot({ x, y }: IPoint, radius: number, opacity: number): ICircle {
    return { isFilled: false, opacity, radius: radius / 2, width: radius, x, y };
}
