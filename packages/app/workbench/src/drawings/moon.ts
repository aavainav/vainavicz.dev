import { ICircle, IPoint, IScenery } from "./drawing";
import { toRadians, toSteps } from "./numbers";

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

/** Draws a moon: its disc, its craters, and up to three short curves of shade inside its lower right edge. */
export function createMoon({ craters, radius, x, y }: IMoon): IScenery {
    const disc: ICircle = { isFilled: true, opacity: 1, radius, width: 1.5, x, y };
    const shades = [0, 1, 2].map(index => ({ index, reach: radius - 2 - 2.2 * index })).filter(({ reach }) => reach > 2);
    return {
        circles: [
            disc,
            ...craters.map(crater => ({ isFilled: false, opacity: 0.55, radius: crater.radius * radius, width: 0.9, x: x + crater.x * radius, y: y + crater.y * radius }))
        ],
        lines: shades.map(({ index, reach }) => ({
            opacity: 0.5 - 0.12 * index,
            points: toSteps(10 + index * 10, 95 - index * 10, 5).map(toRadians).map(angle => ({ x: x + reach * Math.cos(angle), y: y + reach * Math.sin(angle) })),
            width: 0.9
        })),
        stars: []
    };
}
