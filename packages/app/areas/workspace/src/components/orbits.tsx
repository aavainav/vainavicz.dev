import React from "react";

import { IProject } from "../models/project";

/** Defines the orbits' props. */
export interface IOrbitsProps {
    /** The projects, in the manifest's order. */
    readonly projects: IProject[];
}

/** Defines a project's moon: its ring round the workspace, its place on it, and the row it is named on. */
interface IMoon {
    /** The moon's number, its place in the manifest (`01`). */
    readonly number: string;
    /** The project the moon is. */
    readonly project: IProject;
    /** The ring's radius across; it is half that down, the rings being seen at a slant. */
    readonly radius: number;
    /** Where the moon's name is down the drawing. */
    readonly row: number;
    /** Where the moon is across the drawing. */
    readonly x: number;
    /** Where the moon is down the drawing. */
    readonly y: number;
}

// the drawing's geometry, in its 640 by 160 units: the sun half off the left edge and the workspace a planet on its
// orbit; then, however many projects there are, the range their rings spread across, their moons' angles, from the
// first ring's far side round to the last's near side, and the rows of the column they are named down
const sun = { radius: 70, x: -30, y: 80 };
const planet = { radius: 14, x: 260, y: 80 };
const firstRing = 44;
const lastRing = 140;
const firstAngle = -55;
const lastAngle = 55;
const firstRow = 20;
const lastRow = 140;
const column = 470;

/** The value at a place among a count of them spread evenly from first to last: the first, when there is one. */
function spread(first: number, last: number, index: number, count: number): number {
    return count > 1 ? first + index * (last - first) / (count - 1) : first;
}

/** Each project's moon: its ring, its angle round it and its row, each spread evenly from the first to the last. */
function toMoons(projects: IProject[]): IMoon[] {
    return projects.map((project, index) => {
        const radius = spread(firstRing, lastRing, index, projects.length);
        const angle = spread(firstAngle, lastAngle, index, projects.length) * Math.PI / 180;
        return {
            number: String(index + 1).padStart(2, "0"),
            project,
            radius,
            row: spread(firstRow, lastRow, index, projects.length),
            x: planet.x + radius * Math.cos(angle),
            y: planet.y + radius / 2 * Math.sin(angle)
        };
    });
}

/** The overview's drawing: the workbench a sun, the workspace a planet on its orbit, and each project a moon on a ring of its own round the workspace, named down a column. */
export default function Orbits({ projects }: IOrbitsProps): React.JSX.Element {
    const moons = toMoons(projects);

    return (
        <svg className="overview__drawing" aria-hidden="true" fill="none" height="240" preserveAspectRatio="xMinYMid meet" viewBox="0 0 640 160" width="100%">
            <circle className="overview__sun" cx={sun.x} cy={sun.y} r={sun.radius} />
            <circle className="overview__orbit" cx={sun.x} cy={sun.y} r={planet.x - sun.x} />
            {moons.map(moon => <ellipse key={moon.project.id} className="overview__ring" cx={planet.x} cy={planet.y} rx={moon.radius} ry={moon.radius / 2} />)}
            <circle className="overview__planet" cx={planet.x} cy={planet.y} r={planet.radius} />
            <circle className="overview__planet-core" cx={planet.x} cy={planet.y} r="2.5" />
            {moons.map(moon => (
                <g key={moon.project.id}>
                    <polyline className="overview__leader" points={`${moon.x + 5},${moon.y} ${column - 18},${moon.row} ${column - 6},${moon.row}`} />
                    <circle className="overview__moon" cx={moon.x} cy={moon.y} r="3" />
                    <text className="overview__label overview__label--ink" x={column} y={moon.row + 3}>
                        <tspan className="overview__label-number">{moon.number}</tspan> {moon.project.title}
                    </text>
                </g>
            ))}
            <text className="overview__label" textAnchor="middle" x={planet.x} y={planet.y + 31}>Workspace</text>
            <text className="overview__label" x="50" y="154">Workbench</text>
        </svg>
    );
}
