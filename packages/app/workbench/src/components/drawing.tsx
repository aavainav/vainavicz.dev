import React from "react";
import { useObservableValue, useService } from "@common/react";

import { IDrawing } from "../models/drawing";
import { IDrawingPickerService } from "../services/drawing-picker";

import { DrawingCanvas } from "./drawing-canvas";

/** Defines the props of the page's drawing. */
export interface IDrawingProps {
    /** The list of apps, which lies over the drawing: the modules' names keep clear of it. */
    readonly appList: React.RefObject<Element | null>;
}

/** Where the page's drawing goes, behind the list of apps and the headline: empty until the drawing arrives, and left so if it doesn't. */
export const Drawing = ({ appList }: IDrawingProps): React.JSX.Element => {
    const drawingPickerService = useService<IDrawingPickerService>(IDrawingPickerService);
    const drawing = useObservableValue<IDrawing | undefined>(drawingPickerService.drawing);

    return <div id="workbench-drawing" className="drawing">{drawing && <DrawingCanvas appList={appList} drawing={drawing} />}</div>;
};
