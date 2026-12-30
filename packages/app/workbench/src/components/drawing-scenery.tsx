import React from "react";

import { IScenery } from "../drawings/drawing";

import { DrawingCircle } from "./drawing-circle";
import { DrawingLine } from "./drawing-line";
import { DrawingStars } from "./drawing-stars";

/** Defines the props of a layer of a drawing's scenery. */
export interface IDrawingSceneryProps {
    /** The layer to draw. */
    readonly scenery: IScenery;
}

/** A layer of what is behind a drawing's parts: its stars, its circles, then its lines. */
export const DrawingScenery = ({ scenery: { circles, lines, stars } }: IDrawingSceneryProps): React.JSX.Element => (
    <>
        {stars.map((group, index) => <DrawingStars key={index} stars={group} />)}
        {circles.map((circle, index) => <DrawingCircle key={index} circle={circle} />)}
        {lines.map((line, index) => <DrawingLine key={index} line={line} />)}
    </>
);
