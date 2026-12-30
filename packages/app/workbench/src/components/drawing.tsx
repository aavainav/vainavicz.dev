import React from "react";
import { useObservableValue, useService } from "@common/react";

import { IDrawing } from "../drawings/drawing";
import { IDrawingLoaderService } from "../services/drawing-loader";

import { DrawingCanvas } from "./drawing-canvas";

/** Where the page's drawing goes, behind the list of apps and the headline: empty until the drawing arrives, and left so if it doesn't. */
export const Drawing = (): React.JSX.Element => {
    const drawingLoaderService = useService<IDrawingLoaderService>(IDrawingLoaderService);
    const drawing = useObservableValue<IDrawing | undefined>(drawingLoaderService.drawing);

    return <div id="workbench-drawing" className="drawing">{drawing && <DrawingCanvas drawing={drawing} />}</div>;
};
