import { toRandom } from "./random";
import { toPoint, IBearing, IMapSize, IPoint, IStar } from "./stars";
import { IPlacedModule } from "./tree";

/** Defines a small dot on a branch, where it bends or forks. */
export interface IDot extends IPoint {
    /** The name of the module whose colour it takes. */
    readonly colorOf: string;
    /** Its radius, in px. */
    readonly radius: number;
    /** The names of the modules whose way from the shell runs through it. */
    readonly serves: ReadonlyArray<string>;
}

/** Defines a stretch of branch: from a star, or a fork, to the next. */
export interface ILine {
    /** The name of the module whose colour it takes. */
    readonly colorOf: string;
    /** Whether it is dashed, as the way to a root is. */
    readonly isDashed: boolean;
    /** The points it runs through, from the shell's end. */
    readonly points: ReadonlyArray<IPoint>;
    /** The names of the modules whose way from the shell runs along it. */
    readonly serves: ReadonlyArray<string>;
}

/** Defines the map's branches. */
export interface IBranches {
    /** The dots along them. */
    readonly dots: ReadonlyArray<IDot>;
    /** Whether there are so many tips that they are drawn finer. */
    readonly isCrowded: boolean;
    /** The stretches they are made of; those that serve a module run in order from the shell to its star. */
    readonly lines: ReadonlyArray<ILine>;
}

/** Defines where a stretch of branch starts or ends: a star, or a fork. */
interface IJoint extends IBearing, IPoint {
}

/** Defines a stretch of branch before it is bent. */
interface IStretch {
    /** The name of the module whose colour it takes. */
    readonly colorOf: string;
    /** Where it starts. */
    readonly from: IJoint;
    /** Whether it ends at a fork, rather than at a star. */
    readonly isFork: boolean;
    /** Whether it leads to a root. */
    readonly isRoot: boolean;
    /** What its bends are drawn from, so they are the same every time. */
    readonly key: string;
    /** The names of the modules whose way from the shell runs along it. */
    readonly serves: ReadonlyArray<string>;
    /** Where it ends. */
    readonly to: IJoint;
}

/** The most branches that leave a star, or a fork, each on its own. */
const mostApart = 3;

/** Splits stars, from left to right, between the two or three stems they share. */
function toStems(stars: ReadonlyArray<IStar>): ReadonlyArray<ReadonlyArray<IStar>> {
    const count = stars.length > 6 ? 3 : 2;
    const size = stars.length / count;
    return Array.from({ length: count }, (_, index) => stars.slice(Math.round(index * size), Math.round((index + 1) * size)));
}

/** The dots a stretch bends at: up to three, more for a longer one, each a little to one side of the way there. */
function toBends({ colorOf, from, isRoot, key, serves, to }: IStretch, center: IPoint, size: IMapSize, isCrowded: boolean): ReadonlyArray<IDot> {
    const length = Math.hypot(to.x - from.x, to.y - from.y);
    const count = Math.max(0, Math.min(3, Math.round(length / 125) - (length < 160 ? 1 : 0)));
    // the shell has no angle of its own, so a branch leaves it leaning most of the way to where it is going
    const start = from.distance === 0 ? to.angle * 0.72 : from.angle;
    return Array.from({ length: count }, (_, index) => {
        const step = index + 1;
        const fraction = step / (count + 1);
        const bearing = { angle: start + (to.angle - start) * fraction, distance: from.distance + (to.distance - from.distance) * fraction };
        const point = toPoint(bearing, isRoot, center, size);
        const aside = (toRandom(`${key}${step}`) - 0.5) * Math.min(isCrowded ? 14 : 34, length * 0.16);
        return {
            colorOf,
            radius: (isCrowded ? 2.4 : 3.3) + toRandom(`${key}r${step}`) * 1.7,
            serves,
            x: point.x - (to.y - from.y) / length * aside,
            y: point.y + (to.x - from.x) / length * aside
        };
    });
}

/** Grows the branches between the stars `placeStars` placed. More than three from one star share stems, which fork until each has its own; those to the roots never do. */
export function growBranches(modules: ReadonlyArray<IPlacedModule>, shell: string, stars: ReadonlyMap<string, IStar>, size: IMapSize): IBranches {
    const center = stars.get(shell);
    if (!center) {
        return { dots: [], isCrowded: false, lines: [] };
    }

    // the stars that hang from a module's, from left to right
    const toChildren = (host: string): ReadonlyArray<IStar> => modules
        .filter(module => module.host === host)
        .flatMap(({ name }) => stars.get(name) ?? [])
        .sort((a, b) => a.angle - b.angle);

    // a module, and every one whose way runs through it
    const toServed = (name: string): ReadonlyArray<string> => [name, ...toChildren(name).flatMap(child => toServed(child.name))];

    // the stretches from a star, or a fork, to the stars given and on to their tips; `colorOf` colours the stems they share
    const grow = (from: IJoint, children: ReadonlyArray<IStar>, colorOf: string, key: string): ReadonlyArray<IStretch> => {
        if (children.length <= mostApart || children[0].isRoot) {
            return children.flatMap(child => [
                { colorOf: child.name, from, isFork: false, isRoot: child.isRoot, key: child.name, serves: toServed(child.name), to: child },
                ...grow(child, toChildren(child.name), child.name, child.name)
            ]);
        }

        return toStems(children).flatMap((stem, index) => {
            const nearest = Math.min(...stem.map(star => star.distance));
            const bearing = { angle: (stem[0].angle + stem[stem.length - 1].angle) / 2, distance: from.distance + (nearest - from.distance) * 0.36 };
            const fork = { ...bearing, ...toPoint(bearing, false, center, size) };
            return [
                { colorOf, from, isFork: true, isRoot: false, key: `${key}:${stem[0].name}`, serves: stem.flatMap(star => toServed(star.name)), to: fork },
                ...grow(fork, stem, colorOf, `${key}:${index}`)
            ];
        });
    };

    const children = toChildren(shell);
    const stretches = [
        ...grow(center, children.filter(star => !star.isRoot), shell, shell),
        ...grow(center, children.filter(star => star.isRoot), shell, shell)
    ];

    const tips = modules.filter(({ isRoot, name }) => !isRoot && toChildren(name).length === 0);
    const isCrowded = tips.length > 16;
    const bent = stretches.map(stretch => ({ ...stretch, bends: toBends(stretch, center, size, isCrowded) }));
    return {
        dots: bent.flatMap(({ bends, colorOf, isFork, serves, to }) => isFork ? [...bends, { colorOf, radius: 4, serves, x: to.x, y: to.y }] : bends),
        isCrowded,
        lines: bent.map(({ bends, colorOf, from, isRoot, serves, to }) => ({
            colorOf,
            isDashed: isRoot,
            points: [from, ...bends, to].map(({ x, y }) => ({ x, y })),
            serves
        }))
    };
}
