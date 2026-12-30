import React from "react";

import { IPoint, IScenery } from "../drawings/drawing";

import { DrawingCircle } from "./drawing-circle";
import { DrawingLine } from "./drawing-line";

/** Defines the props of a layer of a drawing's scenery. */
export interface IDrawingSceneryProps {
    /** The layer to draw. */
    readonly scenery: IScenery;
}

/** Stars drawn alike as one path: a line of no length for each, which its round ends make a dot. */
function toStarPath(points: ReadonlyArray<IPoint>): string {
    return points.map(({ x, y }) => `M${x.toFixed(1)} ${y.toFixed(1)}h0`).join("");
}

/** A layer of what is behind a drawing's parts: its stars, its circles, then its lines. */
export const DrawingScenery = ({ scenery: { circles, lines, stars } }: IDrawingSceneryProps): React.JSX.Element => (
    <>
        {stars.map(({ opacity, points, size, tone }, index) => (
            <path key={index} className={tone === undefined ? "drawing__stars" : `drawing__stars drawing__stars--${tone}`} d={toStarPath(points)} opacity={opacity} strokeWidth={size} />
        ))}
        {circles.map((circle, index) => <DrawingCircle key={index} circle={circle} />)}
        {lines.map((line, index) => <DrawingLine key={index} line={line} />)}
    </>
);
