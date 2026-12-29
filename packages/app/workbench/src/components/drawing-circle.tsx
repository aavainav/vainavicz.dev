import React from "react";

import { ICircle } from "../drawings/drawing";

/** Defines the props of a drawing's circle. */
export interface IDrawingCircleProps {
    /** The circle to draw. */
    readonly circle: ICircle;
}

/** A circle of a drawing. A filled one hides whatever was drawn before it. */
export const DrawingCircle = ({ circle: { isFilled, opacity, radius, width, x, y } }: IDrawingCircleProps): React.JSX.Element => (
    <circle className={isFilled ? "drawing__circle drawing__circle--filled" : "drawing__circle"} cx={x} cy={y} r={radius} opacity={opacity} strokeWidth={width} />
);
