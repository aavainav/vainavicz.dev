import React from "react";

import { ConstellationBody } from "./constellation-body";

/** Defines the legend's props. */
export interface IConstellationLegendProps {
    /** Where its line sits down the chart. */
    readonly y: number;
}

/** What the marks mean, along the chart's foot. */
export const ConstellationLegend = ({ y }: IConstellationLegendProps): React.JSX.Element => {
    return (
        <g aria-hidden="true">
            <ConstellationBody isListed={true} x={14} y={y - 3} />
            <text className="constellation__name" x={28} y={y}>listed in main.tsx</text>
            <ConstellationBody isListed={false} x={194} y={y - 3} />
            <text className="constellation__name" x={208} y={y}>loaded for another module</text>
            <path className="constellation__link" d={`M414 ${y - 3} H446`} />
            <text className="constellation__name" x={454} y={y}>needs</text>
        </g>
    );
};
