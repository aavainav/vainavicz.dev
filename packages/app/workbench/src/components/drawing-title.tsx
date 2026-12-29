import React from "react";

import { IPoint } from "../drawings/drawing";

/** Defines the props of a title in a drawing. */
export interface IDrawingTitleProps {
    /** The middle of it. */
    readonly at: IPoint;
    /** Its element's id. */
    readonly id: string;
    /** What it says under the title. */
    readonly text: string;
    /** What it names. */
    readonly title: string;
}

/** A title in a drawing, over a line of smaller text, the two centred on a point. */
export const DrawingTitle = ({ at: { x, y }, id, text, title }: IDrawingTitleProps): React.JSX.Element => (
    <g id={id}>
        <text className="drawing__title" x={x} y={y} dy="-0.5em">{title}</text>
        <text className="drawing__text" x={x} y={y} dy="0.75em">{text}</text>
    </g>
);
