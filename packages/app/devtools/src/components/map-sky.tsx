import React from "react";

import { createSky, skySize } from "../map/sky";
import { IPoint } from "../map/stars";

/** The same for every map, so it is made once. */
const sky = createSky();

/** The points as one path: at each a line too short to see, whose round ends make a dot. */
function toPath(points: ReadonlyArray<IPoint>): string {
    return points.map(({ x, y }) => `M${x.toFixed(1)} ${y.toFixed(1)}h.01`).join("");
}

/** The specks of light behind the map. They fill its pane at any size, and say nothing about the modules. */
export const MapSky = (): React.JSX.Element => (
    <svg className="devtools-map-sky" aria-hidden="true" preserveAspectRatio="xMidYMid slice" viewBox={`0 0 ${skySize.width} ${skySize.height}`}>
        {sky.map(({ opacity, points, size }) => <path key={size} d={toPath(points)} opacity={opacity} strokeWidth={size} />)}
    </svg>
);
