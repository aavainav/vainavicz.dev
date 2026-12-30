import React from "react";
import { useObservableValue, useService } from "@common/react";

import { IDrawing } from "../drawings/drawing";
import { IDrawingPickerService } from "../services/drawing-picker";

import { DrawingCanvas } from "./drawing-canvas";

/** Where the page's drawing goes, behind the list of apps and the headline: empty until the drawing arrives, and left so if it doesn't. */
export const Drawing = (): React.JSX.Element => {
    const drawingPickerService = useService<IDrawingPickerService>(IDrawingPickerService);
    const drawing = useObservableValue<IDrawing | undefined>(drawingPickerService.drawing);

    return <div id="workbench-drawing" className="drawing">{drawing && <DrawingCanvas drawing={drawing} />}</div>;
};
