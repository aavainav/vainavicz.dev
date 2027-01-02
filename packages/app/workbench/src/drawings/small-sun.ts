import { ICircle, IPoint, IScenery } from "../models/drawing";

import { toSteps } from "./numbers";
import { toPointAround } from "./shapes";

const radius = 9;
/** The room between the sun and its rays. */
const rayGap = 4;

/** Draws a small sun, for a planet with no moons: its disc, and twelve rays round it, long and short in turn. */
export function createSmallSun({ x, y }: IPoint): IScenery {
    const disc: ICircle = { isFilled: true, opacity: 1, radius, width: 1.6, x, y };
    return {
        circles: [disc],
        lines: toSteps(0, 330, 30).map(angle => {
            const isLong = angle % 60 === 0;
            return {
                opacity: isLong ? 0.9 : 0.6,
                points: [toPointAround(disc, radius + rayGap, angle), toPointAround(disc, radius + (isLong ? 10 : 7.5), angle)],
                width: 1.3
            };
        }),
        stars: []
    };
}
