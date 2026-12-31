import React from "react";
import { Link } from "react-router";

import { IPoint } from "../models/drawing";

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
    /** The address it links to; none for one that is no link. */
    readonly to?: string;
}

/** A title in a drawing, over a line of smaller text, the two centred on a point, and both the link, with an arrow, if it is one. */
export const DrawingTitle = ({ at: { x, y }, id, text, title, to }: IDrawingTitleProps): React.JSX.Element => {
    const words = (
        <>
            <text className="drawing__title" x={x} y={y} dy="-0.5em">{to ? `${title} →` : title}</text>
            <text className="drawing__text" x={x} y={y} dy="0.75em">{text}</text>
        </>
    );

    // named by its title alone, as the two lines would be read as one word
    return <g id={id}>{to ? <Link className="drawing__link" to={to} aria-label={title}>{words}</Link> : words}</g>;
};
