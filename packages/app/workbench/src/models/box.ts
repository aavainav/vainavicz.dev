import { IPoint } from "./drawing";

/** Defines a box that something is drawn in, round its middle. */
export interface IBox extends IPoint {
    /** Half its height. */
    readonly height: number;
    /** Half its width. */
    readonly width: number;
}
