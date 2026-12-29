/** Turns degrees into radians. */
export function toRadians(degrees: number): number {
    return degrees * Math.PI / 180;
}

/** The numbers from one to another, both included, a step apart. */
export function toSteps(from: number, to: number, step: number): ReadonlyArray<number> {
    return Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, index) => from + index * step);
}

/** Gives a number from 0 up to 1 that looks random but is always the same for one seed and index, so a drawing comes out the same every time. */
export function toRandom(seed: number, index: number): number {
    const first = Math.imul(index + 1, 2654435761) ^ Math.imul(seed, 1597334677);
    const second = Math.imul(first ^ (first >>> 15), 2246822507);
    const third = Math.imul(second ^ (second >>> 13), 3266489909);
    return ((third ^ (third >>> 16)) >>> 0) / 4294967296;
}
