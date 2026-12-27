/** Defines how far a branch has grown. */
export interface IBranchGrowth {
    /** How long ago it reached its tip, in seconds; none until it does. */
    readonly age?: number;
    /** How much of it is lit by the pointer, from 0 to 1. */
    readonly glow: number;
    /** How far along its line it is growing to: a little short of the tip while its module loads, and all the way once it's here. */
    readonly goal: number;
    /** How far along its line it has grown. */
    readonly grown: number;
    /** Whether its module is loading, so its goal creeps on. */
    readonly isLoading: boolean;
}

/** A branch whose module hasn't started to load. */
export const seedling: IBranchGrowth = { glow: 0, goal: 0, grown: 0, isLoading: false };

/** How far a branch creeps while its module loads: an import says nothing of how far it has got, so the last stretch waits for the end of it. */
const creepLimit = 0.85;

/** A branch whose module has started to load. */
export function toLoading(branch: IBranchGrowth): IBranchGrowth {
    return branch.goal < 1 ? { ...branch, goal: Math.max(branch.goal, 0.04), isLoading: true } : branch;
}

/** A branch whose module is here, or has failed: it grows to its tip either way, so there is a star to say which. */
export function toFinished(branch: IBranchGrowth): IBranchGrowth {
    return { ...branch, goal: 1, isLoading: false };
}

/** A branch some seconds on. */
export function toNext(branch: IBranchGrowth, seconds: number, isPointedAt: boolean, isStill: boolean): IBranchGrowth {
    const goal = branch.isLoading ? branch.goal + (creepLimit - branch.goal) * seconds * 0.35 : branch.goal;

    // quick while it is far behind, and never slower than a crawl
    const gap = goal - branch.grown;
    const step = Math.max(0.12 * seconds, Math.min(1.9 * seconds, gap * seconds * 7));
    const grown = gap > 0 ? Math.min(goal, branch.grown + step) : branch.grown;
    const hasArrived = grown >= 0.9995;
    const age = hasArrived ? (branch.age === undefined ? 0 : branch.age + seconds) : undefined;

    const glowGoal = isPointedAt && hasArrived ? 1 : 0;
    const isClose = Math.abs(glowGoal - branch.glow) < 0.01;
    const glow = isStill || isClose ? glowGoal : branch.glow + (glowGoal - branch.glow) * Math.min(1, seconds * 12);

    return { age, glow, goal, grown: hasArrived ? 1 : grown, isLoading: branch.isLoading };
}
