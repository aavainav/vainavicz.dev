import { IPoint } from "./drawing";

/** Defines a crater on a moon, measured in the moon's radii from its middle. */
export interface ICrater extends IPoint {
    /** Its radius. */
    readonly radius: number;
}

/** Defines a moon. */
export interface IMoon extends IPoint {
    /** Its craters. */
    readonly craters: ReadonlyArray<ICrater>;
    /** Its radius. */
    readonly radius: number;
}
