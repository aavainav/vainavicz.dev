import React, { useMemo, useState } from "react";
import { useObservableValue, useService } from "@common/react";

import { ILabel, IPoint } from "../drawings/drawing";
import { createJupiter } from "../drawings/jupiter";
import { ISiteApp } from "../models/app";
import { IAppService } from "../services/app";

import { DrawingCircle } from "./drawing-circle";
import { DrawingLine } from "./drawing-line";
import { DrawingTitle } from "./drawing-title";

/** Stars drawn alike as one path: a line of no length for each, which its round ends make a dot. */
function toStarPath(points: ReadonlyArray<IPoint>): string {
    return points.map(({ x, y }) => `M${x.toFixed(1)} ${y.toFixed(1)}h0`).join("");
}

/** Which end of a module's name is at its point, so that it grows away from the drawing. */
function toAnchor({ side }: ILabel): "end" | "middle" | "start" {
    if (side === 0) {
        return "middle";
    }

    return side < 0 ? "end" : "start";
}

/** Says what the drawing shows, for whoever can't see it. */
function toDescription(app: ISiteApp | undefined): string {
    if (!app) {
        return "Shrub, the core";
    }

    const names = app.modules.map(({ name }) => name).join(", ");
    return names ? `${app.title}, built on Shrub with ${names}` : `${app.title}, built on Shrub`;
}

/** The drawing of the app chosen: Shrub at its core, and a part around it for every module the app needs, in the module's colour and with its name. */
export const Drawing = (): React.JSX.Element => {
    const appService = useService<IAppService>(IAppService);
    const apps = useObservableValue(appService.apps);
    const chosen = useObservableValue(appService.chosen);
    // only the parts depend on the app, so the drawing itself is made once
    const [{ core, createParts, name, scenery }] = useState(createJupiter);
    const app = apps.find(({ id }) => id === chosen);
    const modules = app?.modules ?? [];
    const parts = useMemo(() => createParts(modules.length), [createParts, modules.length]);

    return (
        <div id="workbench-drawing" className="drawing">
            <svg className="drawing__canvas" viewBox="0 0 1280 744" role="img" aria-label={toDescription(app)}>
                <g className="drawing__scenery">
                    {scenery.stars.map(({ opacity, points, size, tone }, index) => (
                        <path key={index} className={tone === undefined ? "drawing__stars" : `drawing__stars drawing__stars--${tone}`} d={toStarPath(points)} opacity={opacity} strokeWidth={size} />
                    ))}
                    {scenery.circles.map((circle, index) => <DrawingCircle key={index} circle={circle} />)}
                    {scenery.lines.map((line, index) => <DrawingLine key={index} line={line} />)}
                </g>
                {modules.map((module, index) => (
                    <g key={module.name} className={`drawing__part drawing__part--${module.tone}`}>
                        {parts[index].lines.map((line, place) => <DrawingLine key={place} line={line} />)}
                    </g>
                ))}
                <g className="drawing__core">
                    {core.halo.map((circle, index) => <DrawingCircle key={index} circle={circle} />)}
                    <DrawingCircle circle={core.disc} />
                    <DrawingTitle id="workbench-drawing__core" at={core.disc} title="Shrub" text="The core" />
                </g>
                {modules.map((module, index) => {
                    const { label } = parts[index];
                    // a little way off its point, on the side it grows to
                    return <text key={module.name} className="drawing__name" x={label.x} y={label.y} dx={`${label.side * 0.8}em`} textAnchor={toAnchor(label)}>+ {module.name}</text>;
                })}
                {app && <DrawingTitle id="workbench-drawing__app" at={name} title={app.title} text="Built on Shrub" />}
            </svg>
        </div>
    );
};
