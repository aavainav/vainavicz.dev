import React from "react";

import { IPoint, IStars } from "../drawings/drawing";

/** Defines the props of a drawing's stars. */
export interface IDrawingStarsProps {
    /** The stars to draw, which are all drawn alike. */
    readonly stars: IStars;
}

/** Stars drawn alike as one path: a line of no length for each, which its round ends make a dot. */
function toStarPath(points: ReadonlyArray<IPoint>): string {
    return points.map(({ x, y }) => `M${x.toFixed(1)} ${y.toFixed(1)}h0`).join("");
}

/** Stars of a drawing, in the colour of their tone, or of whatever holds them if they have none. */
export const DrawingStars = ({ stars: { opacity, points, size, tone } }: IDrawingStarsProps): React.JSX.Element => (
    <path className={tone === undefined ? "drawing__stars" : `drawing__stars drawing__stars--${tone}`} d={toStarPath(points)} opacity={opacity} strokeWidth={size} />
);
