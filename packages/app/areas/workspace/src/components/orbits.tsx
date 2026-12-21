import React from "react";

import { IProject } from "../models/project";

/** Defines the orbits' props. */
export interface IOrbitsProps {
    /** The projects, in the manifest's order. */
    readonly projects: IProject[];
}

/** A project's body: where it sits, on an orbit of its own. */
interface IBody {
    /** The project the body is. */
    readonly project: IProject;
    /** The radius of the body's orbit. */
    readonly radius: number;
    /** Where the body is across the drawing. */
    readonly x: number;
    /** Where the body is down the drawing. */
    readonly y: number;
}

// the drawing's geometry, in its 640 by 130 units: the sun half off the left edge, the workspace's orbit, and the
// range the projects' orbits spread across, however many there are
const sun = { radius: 70, x: -30, y: 65 };
const workspaceOrbit = 190;
const firstOrbit = 290;
const lastOrbit = 530;

/** Each project's body: its orbit, spread evenly from the first to the last, and its place on it, high and low in turn. */
function toBodies(projects: IProject[]): IBody[] {
    const step = projects.length > 1 ? (lastOrbit - firstOrbit) / (projects.length - 1) : 0;
    return projects.map((project, index) => {
        const radius = firstOrbit + index * step;
        const y = index % 2 === 0 ? 32 : 98;
        return { project, radius, x: sun.x + Math.sqrt(radius ** 2 - (y - sun.y) ** 2), y };
    });
}

/** The overview's drawing: the workbench a sun, the workspace and each project a body on an orbit of its own. */
export default function Orbits({ projects }: IOrbitsProps): React.JSX.Element {
    const bodies = toBodies(projects);
    const workspaceX = sun.x + workspaceOrbit;

    return (
        <svg className="overview__drawing" aria-hidden="true" fill="none" height="130" preserveAspectRatio="xMinYMid meet" viewBox="0 0 640 130" width="100%">
            <circle className="overview__sun" cx={sun.x} cy={sun.y} r={sun.radius} />
            <circle className="overview__orbit" cx={sun.x} cy={sun.y} r={workspaceOrbit} />
            {bodies.map(body => <circle key={body.project.id} className="overview__orbit" cx={sun.x} cy={sun.y} r={body.radius} />)}
            <circle className="overview__planet" cx={workspaceX} cy={sun.y} r="10" />
            <circle className="overview__planet-core" cx={workspaceX} cy={sun.y} r="2.5" />
            {bodies.map(body => (
                <g key={body.project.id}>
                    <circle className="overview__body-ring" cx={body.x} cy={body.y} r="7" />
                    <circle className="overview__body" cx={body.x} cy={body.y} r="3" />
                    <text className="overview__label overview__label--ink" x={body.x + 12} y={body.y + 3}>{body.project.title}</text>
                </g>
            ))}
            <text className="overview__label" textAnchor="middle" x={workspaceX} y="92">Workspace</text>
            <text className="overview__label" x="50" y="124">Workbench</text>
        </svg>
    );
}