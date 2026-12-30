import { IDrawing } from "../drawings/drawing";

/** Defines a drawing the page can open with, as it is registered: what is known of it before its code is downloaded. */
export interface IDrawingRegistration {
    /** Its id. */
    readonly id: string;
    /** What it is called. */
    readonly name: string;
    /** What kind of drawing it is; one that no other drawing has is a new theme. */
    readonly theme: string;

    /** Imports its code, a chunk of its own, and makes it. */
    load: () => Promise<IDrawing>;
}
