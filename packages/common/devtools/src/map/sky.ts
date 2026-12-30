import { toRandom } from "./random";
import { IMapSize, IPoint } from "./stars";

/** Defines the specks of the sky that are drawn alike. */
export interface ISpecks {
    /** How strongly they are drawn, from `0` to `1`. */
    readonly opacity: number;
    /** Where each of them is. */
    readonly points: ReadonlyArray<IPoint>;
    /** How wide each of them is. */
    readonly size: number;
}

/** The size the sky is drawn at, before it is scaled to fill the map. */
export const skySize: IMapSize = { height: 1172, width: 1117 };

/** How many specks there are of each kind, from the faintest. */
const kinds = [
    { count: 205, opacity: 0.14, size: 1 },
    { count: 134, opacity: 0.3, size: 1.2 },
    { count: 78, opacity: 0.6, size: 1.6 },
    { count: 36, opacity: 0.95, size: 2.2 }
];

/** Scatters the specks behind the map, the same every time. They are no module's, and are much smaller than a module's star. */
export function createSky(): ReadonlyArray<ISpecks> {
    return kinds.map(({ count, opacity, size }, kind) => ({
        opacity,
        points: Array.from({ length: count }, (_, index) => ({
            x: toRandom(`sky-x-${kind}-${index}`) * skySize.width,
            y: toRandom(`sky-y-${kind}-${index}`) * skySize.height
        })),
        size
    }));
}
