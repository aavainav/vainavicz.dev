import React, { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useObservableValue, useService } from "@common/react";

import { ISiteApp } from "../models/app";
import { ICircle, IDrawing, ILabel, ILine, IStars } from "../models/drawing";
import { IAppService } from "../services/app";
import { IDrawingService } from "../services/drawing";

import { DrawingCircle } from "./drawing-circle";
import { DrawingLine } from "./drawing-line";
import { DrawingScenery } from "./drawing-scenery";
import { DrawingStars } from "./drawing-stars";
import { DrawingTitle } from "./drawing-title";

/** Defines the props of the canvas a drawing is drawn on. */
export interface IDrawingCanvasProps {
    /** The list of apps, which lies over the drawing: the modules' names keep clear of it. */
    readonly appList: React.RefObject<Element | null>;
    /** The drawing. */
    readonly drawing: IDrawing;
}

/** Which end of a module's name is at its point, so that it grows away from the drawing. One that leans only partway goes wholly to that side, as how far partway is depends on how wide the name comes out. */
function toAnchor({ side }: ILabel): "end" | "middle" | "start" {
    if (side === 0) {
        return "middle";
    }

    return side < 0 ? "end" : "start";
}

/** The element for a shape of a part: a circle has a radius, stars have a size, and a line has neither. */
function toElement(shape: ICircle | ILine | IStars, index: number): React.JSX.Element {
    if ("radius" in shape) {
        return <DrawingCircle key={index} circle={shape} />;
    }

    return "size" in shape ? <DrawingStars key={index} stars={shape} /> : <DrawingLine key={index} line={shape} />;
}

/** Says what the drawing shows, for whoever can't see it. */
function toDescription(app: ISiteApp | undefined): string {
    if (!app) {
        return "Shrub, the core";
    }

    const names = app.modules.map(({ name }) => name).join(", ");
    return names ? `${app.title}, built on Shrub with ${names}` : `${app.title}, built on Shrub`;
}

/** A drawing of the app chosen: Shrub at its core, and a part around it for every module the app needs, in the module's colour and with its name. The app's name links to its page. It builds up as it first shows, and the parts do again for another app. */
export const DrawingCanvas = ({ appList, drawing: { core, createParts, name, scenery, sky } }: IDrawingCanvasProps): React.JSX.Element => {
    const appService = useService<IAppService>(IAppService);
    const drawingService = useService<IDrawingService>(IDrawingService);
    const apps = useObservableValue<ReadonlyArray<ISiteApp>>(appService.apps);
    const chosen = useObservableValue<string | undefined>(appService.chosen);
    const canvas = useRef<SVGSVGElement>(null);
    const app = apps.find(({ id }) => id === chosen);
    const modules = app?.modules ?? [];
    const parts = useMemo(() => createParts(modules.length), [createParts, modules.length]);

    // before the browser paints, so the finished drawing never flashes up first; Shrub goes first, as the parts wait for it
    useLayoutEffect(() => {
        if (!canvas.current) {
            return;
        }

        const shrub = canvas.current.querySelectorAll<SVGElement>(".drawing__core, .drawing__app");
        const surroundings = canvas.current.querySelectorAll<SVGElement>(".drawing__halo, .drawing__scenery");
        return drawingService.drawShrub([...shrub], [...surroundings]);
    }, [drawingService]);

    // follows the app's id, as its modules are a new list each time any app registers
    useLayoutEffect(() => {
        if (!canvas.current) {
            return;
        }

        const partElements = canvas.current.querySelectorAll<SVGElement>(".drawing__part");
        const markElements = canvas.current.querySelectorAll<SVGElement>(".drawing__mark");
        return drawingService.drawParts([...partElements], [...markElements]);
    }, [app?.id, drawingService]);

    // not a layout effect, as the list comes after the drawing, so its ref may not be set until those have run
    useEffect(() => {
        if (!canvas.current || !appList.current) {
            return;
        }

        const nameElements = canvas.current.querySelectorAll<SVGElement>(".drawing__name");
        return drawingService.keepClear([...nameElements], appList.current);
    }, [app?.id, appList, drawingService]);

    return (
        <svg ref={canvas} className="drawing__canvas" viewBox="0 0 1280 744">
            {/* one image to a screen reader, all but the app's name, which is a link */}
            <g role="img" aria-label={toDescription(app)}>
                <g className="drawing__sky"><DrawingScenery scenery={sky} /></g>
                <g className="drawing__scenery"><DrawingScenery scenery={scenery} /></g>
                {modules.map((module, index) => (
                    <g key={module.name} className={`drawing__part drawing__part--${module.tone}`}>
                        {parts[index].lines.map((line, place) => <DrawingLine key={place} line={line} />)}
                    </g>
                ))}
                <g className="drawing__halo">
                    {core.front?.map((line, index) => <DrawingLine key={index} line={line} />)}
                    {core.halo.map((circle, index) => <DrawingCircle key={index} circle={circle} />)}
                </g>
                <g className="drawing__core">
                    <DrawingCircle circle={core.disc} />
                    {core.shapes?.map(toElement)}
                    <DrawingTitle id="workbench-drawing__core" at={core.disc} title="Shrub" text="The core" />
                </g>
                {/* after every part, so that a part's shapes are over the lines of them all */}
                {modules.map((module, index) => {
                    const { label, shapes } = parts[index];
                    return (
                        <g key={module.name} className={`drawing__mark drawing__mark--${module.tone}`}>
                            {shapes && <g className="drawing__shapes">{shapes.map(toElement)}</g>}
                            {/* a little way off its point, on the side it grows to */}
                            <text className="drawing__name" x={label.x} y={label.y} dx={`${label.side * 0.8}em`} textAnchor={toAnchor(label)}>+ {module.name}</text>
                        </g>
                    );
                })}
            </g>
            <g className="drawing__app">
                {app && <DrawingTitle id="workbench-drawing__app" at={name} title={app.title} text="Built on Shrub" to={`/app/${app.id}`} />}
            </g>
        </svg>
    );
};
