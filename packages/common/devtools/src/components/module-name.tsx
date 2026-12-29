import React from "react";

import { ILabel, LabelAlign } from "../map/label";
import { statusWords, IAppModule } from "../models/module";

/** Defines the properties of a module's name on the map. */
export interface IModuleNameProps {
    /** Where the name goes. */
    readonly label: ILabel;
    /** The module it names. */
    readonly module: IAppModule;
}

/** Which part of the text sits at its `x`, for each way it is set. */
const anchors: Readonly<Record<LabelAlign, "end" | "middle" | "start">> = { center: "middle", left: "start", right: "end" };
/** How far the text sits below the top of its box, in px. */
const baseline = 12;
/** How far the status sits below the name, in px. */
const lineHeight = 15;

/** Where the text is anchored: its box's left edge, middle or right edge. */
function toAnchorX({ align, width, x }: ILabel): number {
    const share = { center: 0.5, left: 0, right: 1 }[align];
    return x + width * share;
}

/** A module's name on the map, with its status under it unless it has loaded. Hidden from a screen reader, as the star's link says both. */
export const ModuleName = ({ label, module: { name, status } }: IModuleNameProps): React.JSX.Element => {
    const x = toAnchorX(label);

    return (
        <text
            className={status === "failed" ? "devtools-module-name devtools-module-name--failed" : "devtools-module-name"}
            aria-hidden="true"
            fontSize={label.fontSize}
            textAnchor={anchors[label.align]}
            x={x}
            y={label.y + baseline}
        >
            {name}
            {status !== "loaded" && <tspan className="devtools-module-name__status" dy={lineHeight} x={x}>{statusWords[status].toLowerCase()}</tspan>}
        </text>
    );
};
