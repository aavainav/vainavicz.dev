import React from "react";

/** Defines a step of the load, as a box in the chart. */
export interface IWorkflowStepProps {
    /** What the sample does at the step, under its title. */
    readonly note: string;
    /** The step's number, when it is one of a module's three methods. */
    readonly number?: number;
    /** What the step does. */
    readonly title: string;
    /** Where the box's top edge sits. */
    readonly y: number;
}

/** The chart's column of steps: its left edge, its width and its centre, in the drawing's units. */
const column = { center: 224, left: 44, width: 360 };

/** A step: a box, with an arrow down to what comes next, drawn with the marker the chart defines (`shrub-core-arrow`). */
export const WorkflowStep = ({ note, number, title, y }: IWorkflowStepProps): React.JSX.Element => {
    return (
        <>
            <rect className="workflow__shape" x={column.left} y={y} width={column.width} height={60} />
            <text className="workflow__title" x={column.center} y={y + 24}>
                {number !== undefined && <tspan className="workflow__number">{number} </tspan>}
                {title}
            </text>
            <text className="workflow__note" x={column.center} y={y + 45}>{note}</text>
            <path className="workflow__link" d={`M${column.center} ${y + 60} V${y + 88}`} markerEnd="url(#shrub-core-arrow)" />
        </>
    );
};
