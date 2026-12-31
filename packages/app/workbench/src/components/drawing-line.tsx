import React from "react";

import { ILine, IPoint } from "../models/drawing";

/** Defines the props of a drawing's line. */
export interface IDrawingLineProps {
    /** The line to draw. */
    readonly line: ILine;
}

/** The path through a line's points, to a tenth of a unit, which is finer than a screen shows. */
function toPath(points: ReadonlyArray<IPoint>): string {
    return `M${points.map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`;
}

/** The classes of a line: one that is filled, or solid, has another for it. */
function toClass({ isFilled, isSolid }: ILine): string {
    if (isFilled) {
        return "drawing__line drawing__line--filled";
    }

    return isSolid ? "drawing__line drawing__line--solid" : "drawing__line";
}

/** A line of a drawing, in the colour of whatever holds it. Its length counts as 1, whatever it is, so that a dash can draw it in. */
export const DrawingLine = ({ line }: IDrawingLineProps): React.JSX.Element => (
    <path className={toClass(line)} d={toPath(line.points)} opacity={line.opacity} pathLength={1} strokeWidth={line.width} />
);
