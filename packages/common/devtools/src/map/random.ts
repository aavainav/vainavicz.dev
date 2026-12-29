/** Gives a number from 0 to 1 that looks random but is always the same for one text, so a module's branch bends the same way every time it is drawn. */
export function toRandom(text: string): number {
    let mixed = 2166136261;
    for (let index = 0; index < text.length; index++) {
        mixed = Math.imul(mixed ^ text.charCodeAt(index), 16777619);
    }

    mixed = Math.imul(mixed ^ (mixed >>> 15), 2246822507);
    return ((mixed ^ (mixed >>> 13)) >>> 0) / 4294967296;
}
