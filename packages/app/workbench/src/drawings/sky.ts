import { ILine, IPoint, IScenery, IStars } from "./drawing";
import { toRandom, toSteps } from "./numbers";

/** Defines an oval of sky that is kept clear for what is drawn there. */
export interface IClearing extends IPoint {
    /** Half its height. */
    readonly height: number;
    /** The share of the fine stars left in it, from `0` to `1`. */
    readonly share: number;
    /** Half its width. */
    readonly width: number;
}

/** Defines a star. */
interface IStar extends IPoint {
    /** How strongly it is drawn. */
    readonly opacity: number;
    /** How wide it is. */
    readonly size: number;
    /** The tone it is tinted with, if it has one. */
    readonly tone?: number;
}

/** Defines a value to choose, and how often it is chosen beside the others. */
interface IChoice<T> {
    /** What it is. */
    readonly value: T;
    /** How often it is chosen. */
    readonly weight: number;
}

/** Defines how bright a star of the clusters is. */
interface IBrightness {
    /** How strongly it is drawn. */
    readonly opacity: number;
    /** How wide it is. */
    readonly size: number;
}

/** Defines a cluster of stars. */
interface ICluster extends IPoint {
    /** How many stars it is made from; any too near another, or outside its part of the sky, are left out. */
    readonly count: number;
    /** The number its random numbers start from. */
    readonly seed: number;
    /** How far it spreads. */
    readonly spread: number;
}

/** Defines a bright star, with a cross of light. */
interface IBrightStar extends IPoint {
    /** How far the cross reaches from its middle. */
    readonly reach: number;
}

const archSeed = 522;
const trailSeed = 9;
/** How many fine stars the arch has. */
const archCount = 2500;
/** How many places are tried for them: enough to find that many, however large the clearing. */
const archTries = 50000;
const archSizes: ReadonlyArray<IChoice<number>> = [
    { value: 0.9, weight: 20 },
    { value: 1.3, weight: 14 },
    { value: 1.9, weight: 6 },
    { value: 2.7, weight: 2.2 },
    { value: 3.5, weight: 0.7 }
];
const archOpacities = [0.35, 0.5, 0.7, 0.9];
const bigCluster: ICluster = { count: 105, seed: 7, spread: 70, x: 262, y: 322 };
const smallCluster: ICluster = { count: 58, seed: 8, spread: 44, x: 108, y: 486 };
/** How many stars drift between the two clusters, and past them. */
const trailCount = 85;
/** How bright the clusters' stars are, from the faintest, and how often each is chosen in a cluster. */
const clusterBrightness: ReadonlyArray<IChoice<IBrightness>> = [
    { value: { opacity: 0.5, size: 1.1 }, weight: 10 },
    { value: { opacity: 0.66, size: 1.6 }, weight: 8 },
    { value: { opacity: 0.85, size: 2.3 }, weight: 4 },
    { value: { opacity: 1, size: 3.2 }, weight: 1.4 }
];
/** The same for the stars that drift between them, which are fainter. */
const trailBrightness = [14, 7, 2, 0.4].map((weight, index) => ({ ...clusterBrightness[index], weight }));
/** The angle from the big cluster to the small one. */
const clusterAngle = Math.atan2(smallCluster.y - bigCluster.y, smallCluster.x - bigCluster.x);
/** The tones of the clusters' stars; most have none, and are drawn in the site's ink. */
const clusterTones: ReadonlyArray<IChoice<number | undefined>> = [
    { value: undefined, weight: 13 },
    { value: 0, weight: 1.5 },
    { value: 1, weight: 0.9 },
    { value: 2, weight: 1.3 },
    { value: 3, weight: 1.2 }
];
const brightStars: ReadonlyArray<IBrightStar> = [
    { reach: 13, x: 258, y: 316 },
    { reach: 7, x: 300, y: 286 },
    { reach: 8, x: 214, y: 350 },
    { reach: 5.5, x: 306, y: 346 },
    { reach: 10, x: 106, y: 482 },
    { reach: 6, x: 140, y: 506 },
    { reach: 5, x: 80, y: 456 }
];

/** Goes smoothly from 0 to 1 as a value goes from one number to another. */
function ease(from: number, to: number, value: number): number {
    const share = Math.max(0, Math.min(1, (value - from) / (to - from)));
    return share * share * (3 - 2 * share);
}

/** Chooses a value by a random number from 0 to 1. */
function choose<T>(choices: ReadonlyArray<IChoice<T>>, random: number): T {
    const total = choices.reduce((sum, { weight }) => sum + weight, 0);
    const index = choices.findIndex((_, place) => choices.slice(0, place + 1).reduce((sum, { weight }) => sum + weight, 0) > random * total);
    return choices[index < 0 ? choices.length - 1 : index].value;
}

/** Turns two random numbers from 0 to 1 into one that is mostly near 0, on a bell curve. */
function toBell(first: number, second: number): number {
    return Math.sqrt(-2 * Math.log(1 - first)) * Math.cos(2 * Math.PI * second);
}

/** How far a point is from the middle of a clearing: `1` is its edge. */
function toDistance({ height, width, x, y }: IClearing, point: IPoint): number {
    return Math.hypot((point.x - x) / width, (point.y - y) / height);
}

/** How likely a fine star is at a point: most along a broad arch with a dark lane down its middle, and none where the page has words. */
function toDensity({ x, y }: IPoint, clearing: IClearing): number {
    const isInList = x > 1022 && x < 1200 && y > 60 && y < 392 && (y - 60) % 69 < 52;
    const isInHeadline = x < 530 && y > 526;
    if (isInList || isInHeadline) {
        return 0;
    }

    const across = Math.hypot((x - 640) / 1.28, y - 650) - 438 + 12 * Math.sin(x / 70);
    const lane = 1 - 0.8 * Math.exp(-(((across + 9 * Math.sin(x / 33)) / 12) ** 2));
    return (0.06 + lane * Math.exp(-((across / 66) ** 2)))
        * (clearing.share + (1 - clearing.share) * ease(0.92, 1.16, toDistance(clearing, { x, y })))
        // fades out towards the edges, and above the headline and the list
        * ease(-14, 60, y) * ease(738, 560, y) * ease(-345, -200, x) * ease(1625, 1480, x)
        * (x < 530 ? ease(534, 430, y) : 1)
        * (x > 1015 && y < 430 ? 0.35 : 1);
}

/** The fine stars of the arch. It runs past both sides of the canvas, for a window wider than the drawing. */
function createArch(clearing: IClearing): ReadonlyArray<IStar> {
    const random = (index: number, offset: number): number => toRandom(archSeed, index * 5 + offset);
    return toSteps(0, archTries - 1, 1)
        .map(index => ({ index, x: -345 + 1970 * random(index, 0), y: -14 + 754 * random(index, 1) }))
        .filter(({ index, x, y }) => random(index, 2) < toDensity({ x, y }, clearing))
        .slice(0, archCount)
        .map(({ index, x, y }) => ({ opacity: archOpacities[Math.floor(random(index, 3) * archOpacities.length)], size: choose(archSizes, random(index, 4)), x, y }));
}

/** The point some way along the line from the big cluster towards the small one, and some way to the side of it. */
function toClusterPoint({ x, y }: IPoint, along: number, aside: number): IPoint {
    return {
        x: x + along * Math.cos(clusterAngle) - aside * Math.sin(clusterAngle),
        y: y + along * Math.sin(clusterAngle) + aside * Math.cos(clusterAngle)
    };
}

/** The stars of a cluster, closest together in its middle, and drawn out towards the other cluster. */
function createCluster(cluster: ICluster): ReadonlyArray<IStar> {
    return toSteps(0, cluster.count - 1, 1).map(index => {
        const random = (offset: number): number => toRandom(cluster.seed, index * 5 + offset);
        const distance = cluster.spread * Math.min(1.7, 0.62 * Math.abs(toBell(random(0), random(1))) + 0.04);
        const angle = 2 * Math.PI * random(2);
        return {
            ...toClusterPoint(cluster, 1.25 * distance * Math.cos(angle), 0.8 * distance * Math.sin(angle)),
            ...choose(clusterBrightness, random(3)),
            tone: choose(clusterTones, random(4))
        };
    });
}

/** The stars that drift between the two clusters and past them, in a thin winding trail. */
function createTrail(): ReadonlyArray<IStar> {
    const length = Math.hypot(smallCluster.x - bigCluster.x, smallCluster.y - bigCluster.y);
    return toSteps(0, trailCount - 1, 1).map(index => {
        const random = (offset: number): number => toRandom(trailSeed, index * 5 + offset);
        const along = -0.55 + 2.15 * random(0);
        return {
            ...toClusterPoint(bigCluster, along * length, 26 * Math.sin(3.1 * along) + 15 * toBell(random(1), random(2))),
            ...choose(trailBrightness, random(3)),
            tone: choose(clusterTones, random(4))
        };
    });
}

/** Leaves out the stars that are too near one before them. */
function toSpaced(stars: ReadonlyArray<IStar>): ReadonlyArray<IStar> {
    return stars.reduce<ReadonlyArray<IStar>>((kept, star) =>
        kept.some(({ x, y }) => Math.hypot(x - star.x, y - star.y) < 3.2) ? kept : [...kept, star], []);
}

/** Puts the stars that are drawn alike together, so that each group can be one element on the page. */
function toGroups(stars: ReadonlyArray<IStar>): ReadonlyArray<IStars> {
    const keyed = stars.map(star => ({ key: [star.opacity, star.size, star.tone].join(" "), star }));
    return [...new Set(keyed.map(({ key }) => key))].map(key => {
        const group = keyed.filter(entry => entry.key === key).map(({ star }) => star);
        const [{ opacity, size, tone }] = group;
        return { opacity, points: group.map(({ x, y }) => ({ x, y })), size, tone };
    });
}

/** The cross of light on a bright star. */
function toCross({ reach, x, y }: IBrightStar): ReadonlyArray<ILine> {
    return [
        { opacity: 0.8, points: [{ x: x - reach, y }, { x: x + reach, y }], width: 0.9 },
        { opacity: 0.8, points: [{ x, y: y - reach }, { x, y: y + reach }], width: 0.9 }
    ];
}

/** Draws the night sky behind every drawing: a broad arch of fine stars, and two clusters on the left, with a clearing for the drawing itself. */
export function createSky(clearing: IClearing): IScenery {
    const clustered = [...createCluster(bigCluster), ...createCluster(smallCluster), ...createTrail()]
        .filter(({ x, y }) => x > 8 && x < 384 && y > 60 && y < 524)
        .filter(star => toDistance(clearing, star) >= 1.04);
    const bright = brightStars.filter(star => toDistance(clearing, star) >= 1.08);
    return {
        circles: [],
        lines: bright.flatMap(toCross),
        stars: toGroups([
            ...createArch(clearing),
            ...toSpaced(clustered),
            ...bright.map(({ reach, x, y }) => ({ opacity: 1, size: 2.4 + reach * 0.13, x, y }))
        ])
    };
}
