import { createRandom } from "./random";
import { IPoint, Route, toDistance } from "./route";

/** Defines a branch passing through a star. */
export interface IPass {
    /** The branch, by its place from the left. */
    readonly branch: number;
    /** How far along the branch the star is. */
    readonly fraction: number;
}

/** Defines a star on the way to one or more of the shrub's tips. */
export interface IWayStar {
    /** The branches that pass through it, each with how far along the branch it is. A star near the shrub that no branch passes has none. */
    readonly passes: ReadonlyArray<IPass>;
    /** Where it is. */
    readonly point: IPoint;
}

/** Defines the shrub's shape. */
export interface ILayout {
    /** Each branch's line, from the root to its tip, from left to right. */
    readonly branches: ReadonlyArray<Route>;
    /** Where every branch starts. */
    readonly root: IPoint;
    /** The stars between the root and the tips. */
    readonly stars: ReadonlyArray<IWayStar>;
}

/** Defines a place a branch can pass, and the cheapest way found to it so far. */
interface IStop {
    /** What the way to it costs. */
    readonly cost: number;
    /** The stop before it, by its index. */
    readonly from?: number;
}

/** The drawing's size, before it is scaled to the page. */
export const layoutSize = { height: 360, width: 480 };

/** How far the tips fan out to each side of straight up. */
const fan = 78 * Math.PI / 180;
/** The farthest one star can be from the next on a branch. */
const reach = 92;
const root: IPoint = { x: 240, y: 322 };
/** The seed the shape grows from; another gives another shrub. */
const seed = 12;
/** The least room between two stars. */
const spacing = 40;
/** The least room between a star and a tip. */
const tipSpacing = 32;

/** A place on the fan: `angle` from straight up, and `distance` from the root, 1 being its rim. */
function toFanned(angle: number, distance: number): IPoint {
    return { x: root.x + Math.sin(angle) * 224 * distance, y: root.y - Math.cos(angle) * 286 * distance };
}

/** The tips, fanned around the root from left to right, uneven as stars are, and kept apart. */
function createTips(count: number): IPoint[] {
    const random = createRandom(seed);
    const tips: IPoint[] = [];
    for (let index = 0; index < count; index++) {
        const lean = count > 1 ? index / (count - 1) * 2 - 1 : 0;
        let best: IPoint | undefined;
        let room = -1;
        // a few tries, until one has room around it
        for (let attempt = 0; attempt < 24 && room < 62; attempt++) {
            const angle = lean * fan * 0.97 + (random() - 0.5) * (2 * fan / count) * 0.62;
            const distance = 0.66 + 0.34 * (index % 2 ? random() * 0.55 : 0.5 + random() * 0.5);
            const tip = toFanned(angle, distance);
            const isInside = tip.x >= 26 && tip.x <= 454 && tip.y >= 34 && tip.y <= 292;
            const around = Math.min(70, ...tips.map(other => toDistance(other, tip)));
            if (isInside && around > room) {
                best = tip;
                room = around;
            }
        }

        tips.push(best ?? toFanned(lean * fan, 0.7));
    }

    return tips;
}

/** The root, then stars scattered over the shrub's half circle, clear of one another and of the tips. */
function createStops(tips: ReadonlyArray<IPoint>): IPoint[] {
    const random = createRandom(seed);
    const stops = [root];
    for (let attempt = 0; attempt < 1600; attempt++) {
        const stop = { x: 30 + random() * 420, y: 60 + random() * 244 };
        const isInside = Math.hypot((stop.x - root.x) / 214, (stop.y - root.y) / 268) <= 1 && stop.y <= 306 - Math.abs(stop.x - root.x) * 0.1;
        if (isInside && stops.every(other => toDistance(other, stop) > spacing) && tips.every(tip => toDistance(tip, stop) > tipSpacing)) {
            stops.push(stop);
        }
    }

    return stops;
}

/** What it costs a branch to go from one star to the next: more for a long hop, so it takes several short ones, and for one that goes down. */
function toCost(from: IPoint, to: IPoint): number {
    const distance = toDistance(from, to);
    const drop = to.y - from.y;
    return Math.pow(distance, 1.55) * (drop > 0 ? 1 + drop / distance * 1.4 : 1);
}

/** The stars on the cheapest way from the root to each tip. Tips that share the start of their way share its stars, so they part as real branches do. */
function findWays(stops: ReadonlyArray<IPoint>, tips: ReadonlyArray<IPoint>): IPoint[][] {
    const points = [...stops, ...tips];
    const found: IStop[] = points.map((_, index) => ({ cost: index === 0 ? 0 : Infinity }));
    const open = new Set(points.keys());
    while (open.size > 0) {
        const nearest = [...open].reduce((best, index) => found[index].cost < found[best].cost ? index : best);
        open.delete(nearest);
        // a tip is always the end of a way
        if (nearest < stops.length) {
            for (const index of open) {
                const cost = found[nearest].cost + toCost(points[nearest], points[index]);
                // only the first hop, from the root, can be a long one
                if (cost < found[index].cost && (nearest === 0 || toDistance(points[nearest], points[index]) <= reach)) {
                    found[index] = { cost, from: nearest };
                }
            }
        }
    }

    return tips.map((_, index) => {
        const way: IPoint[] = [];
        for (let stop = found[stops.length + index].from; stop; stop = found[stop].from) {
            way.unshift(points[stop]);
        }

        return way;
    });
}

/** Lays out a shrub with a branch for each of `count` modules: the same shape every time for the same count. */
export function createLayout(count: number): ILayout {
    const tips = createTips(count);
    const stops = createStops(tips);
    const ways = findWays(stops, tips);
    const branches = tips.map((tip, index) => new Route([root, ...ways[index], tip]));

    const passed = [...new Set(ways.flat())];
    // a few that no branch passes stay in the sky around it
    const strays = stops.slice(1).filter((stop, index) => index % 5 < 2 && !passed.includes(stop));
    const stars = [...passed, ...strays].map(point => ({
        passes: ways.flatMap((way, branch) => way.includes(point) ? [{ branch, fraction: branches[branch].fractions[way.indexOf(point) + 1] }] : []),
        point
    }));

    return { branches, root, stars };
}
