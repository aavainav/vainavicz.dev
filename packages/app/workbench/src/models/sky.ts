import { IPoint } from "./drawing";

/** Defines an oval of sky that is kept clear for what is drawn there. */
export interface IClearing extends IPoint {
    /** Half its height. */
    readonly height: number;
    /** The share of the fine stars left in it, from `0` to `1`. */
    readonly share: number;
    /** Half its width. */
    readonly width: number;
}
