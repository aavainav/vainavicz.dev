import { toRandom } from "./random";
import { IPlacedModule } from "./tree";

/** Defines a point on the map, in px from its top left. */
export interface IPoint {
    /** How far across it is. */
    readonly x: number;
    /** How far down it is. */
    readonly y: number;
}

/** Defines the map's size, in px. */
export interface IMapSize {
    /** Its height. */
    readonly height: number;
    /** Its width. */
    readonly width: number;
}

/** Defines where something on the map is as seen from the shell. */
export interface IBearing {
    /** Its angle, in radians, from straight up, or from straight down for a root; more than 0 is to the right. */
    readonly angle: number;
    /** How far out it is: 0 is the shell, and 1 the map's rim. */
    readonly distance: number;
}

/** Defines where a module's star is as seen from the shell. */
interface IStarBearing extends IBearing {
    /** The name of its module. */
    readonly name: string;
}

/** Defines a module's star on the map. */
export interface IStar extends IStarBearing, IPoint {
    /** Whether it hangs below the shell, as something the shell needs. */
    readonly isRoot: boolean;
    /** Its radius, in px. */
    readonly radius: number;
}

/** The names of the modules that hang from each, by its name; none for a module that nothing hangs from. */
type Branches = ReadonlyMap<string, ReadonlyArray<string>>;

/** What hangs from each module, in the order given. */
function toBranches(modules: ReadonlyArray<IPlacedModule>): Branches {
    const hosts = new Set(modules.map(module => module.host));
    return new Map([...hosts].map(host => [host, modules.filter(module => module.host === host).map(module => module.name)]));
}

/** The modules at the ends of a module's branches, from left to right; itself, if nothing hangs from it. */
function findTips(branches: Branches, name: string): ReadonlyArray<string> {
    return branches.get(name)?.flatMap(child => findTips(branches, child)) ?? [name];
}

/** The same branches, each module's fullest one in the middle and the rest to either side of it. */
function toFanned(branches: Branches): Branches {
    const toFullness = (name: string): number => findTips(branches, name).length;
    return new Map([...branches].map(([host, names]) => [
        host,
        [...names]
            .sort((a, b) => toFullness(b) - toFullness(a))
            .reduce<ReadonlyArray<string>>((fanned, name, index) => index % 2 === 0 ? [name, ...fanned] : [...fanned, name], [])
    ]));
}

/** How many modules a module is from the shell. */
function toDepth(modules: ReadonlyArray<IPlacedModule>, name: string): number {
    const module = modules.find(each => each.name === name);
    return module ? 1 + toDepth(modules, module.host) : 0;
}

/** How many modules long the longest branch from a module is. */
function toLength(branches: Branches, name: string): number {
    return Math.max(0, ...(branches.get(name) ?? []).map(child => 1 + toLength(branches, child)));
}

/** Fans what plugs into the shell out above it: the tips evenly from left to right, at uneven distances, and a module that others hang from in the middle of its tips. */
function fanAbove(modules: ReadonlyArray<IPlacedModule>, shell: string): ReadonlyArray<IStarBearing> {
    const branches = toFanned(toBranches(modules));
    const tips = findTips(branches, shell);
    const spread = Math.min(tips.length > 16 ? 86 : 76, 9 + tips.length * 11) * Math.PI / 180;
    const distances = tips.length > 14 ? [1, 0.8, 0.92, 0.7] : [0.88, 1, 0.92, 1];

    const toTipAngle = (name: string): number => tips.length > 1 ? -spread + 2 * spread * tips.indexOf(name) / (tips.length - 1) : 0.12;
    const toForkDistance = (name: string): number => {
        const depth = toDepth(modules, name);
        return depth > 0 ? depth / (depth + toLength(branches, name)) * 0.94 : 0;
    };

    return modules.map(({ host, name }) => {
        if (branches.has(name)) {
            const ends = findTips(branches, name);
            return { angle: (toTipAngle(ends[0]) + toTipAngle(ends[ends.length - 1])) / 2, distance: toForkDistance(name), name };
        }

        // a tip never crowds the star it hangs from
        const clear = host === shell ? 0 : Math.min(1, toForkDistance(host) + 0.27);
        const distance = Math.max(distances[tips.indexOf(name) % distances.length], clear) - toRandom(name) * 0.06;
        return { angle: toTipAngle(name), distance, name };
    });
}

/** Fans the shell's roots out below it: the tips evenly from left to right, each root as far down as it is deep, and one that others hang from in the middle of them. */
function fanBelow(roots: ReadonlyArray<IPlacedModule>, shell: string): ReadonlyArray<IStarBearing> {
    const branches = toBranches(roots);
    const tips = findTips(branches, shell);
    const deepest = toLength(branches, shell);
    const spread = Math.min(2.1, tips.length * 0.95);

    const toAngle = (name: string): number => {
        const children = branches.get(name);
        if (children) {
            return children.reduce((sum, child) => sum + toAngle(child), 0) / children.length;
        }

        return tips.length > 1 ? (tips.indexOf(name) / (tips.length - 1) - 0.5) * spread : 0;
    };

    return roots.map(({ name }) => ({ angle: toAngle(name), distance: toDepth(roots, name) / deepest, name }));
}

/** A star's radius: smaller on a map with many tips, and smaller still when that map is small. */
function toRadius(tipCount: number, { height, width }: IMapSize): number {
    if (tipCount <= 12) {
        return 20;
    }

    return (tipCount <= 20 ? 16 : 12) * Math.max(0.6, Math.min(1, Math.min(width, height) / 700));
}

/** Where a bearing is on the map: above the shell, or below it for a root. `center` is where the shell is; the margins leave room for the names. */
export function toPoint({ angle, distance }: IBearing, isRoot: boolean, center: IPoint, { height, width }: IMapSize): IPoint {
    const reach: IPoint = isRoot
        ? { x: width * 0.24, y: height - center.y - 58 }
        : { x: width / 2 - Math.min(100, width * 0.12), y: 66 - center.y };
    return { x: center.x + reach.x * distance * Math.sin(angle), y: center.y + reach.y * distance * Math.cos(angle) };
}

/** Places a star for the shell and one for each module, by name: what plugs into the shell above it, and its roots below. */
export function placeStars(modules: ReadonlyArray<IPlacedModule>, shell: string, size: IMapSize): ReadonlyMap<string, IStar> {
    const plugged = modules.filter(module => !module.isRoot);
    const roots = modules.filter(module => module.isRoot);
    const radius = toRadius(findTips(toBranches(plugged), shell).length, size);

    // the shell sits lower with no roots to leave room for
    const center: IPoint = { x: size.width / 2, y: size.height * (roots.length > 0 ? 0.76 : 0.88) };
    const toStar = (bearing: IStarBearing, isRoot: boolean): IStar => ({
        ...bearing,
        ...toPoint(bearing, isRoot, center, size),
        isRoot,
        radius: isRoot ? Math.min(radius, 14) : radius
    });

    const stars: ReadonlyArray<IStar> = [
        { ...center, angle: 0, distance: 0, isRoot: false, name: shell, radius: radius + 4 },
        ...fanAbove(plugged, shell).map(bearing => toStar(bearing, false)),
        ...fanBelow(roots, shell).map(bearing => toStar(bearing, true))
    ];
    return new Map(stars.map(star => [star.name, star]));
}
