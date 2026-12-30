import { IDrawing } from "./drawing";

/** Defines a drawing the page can open with. */
export interface IListedDrawing {
    /** Its id. */
    readonly id: string;
    /** What it is called. */
    readonly name: string;
    /** What kind of drawing it is; one that isn't in the list yet is a new theme. */
    readonly theme: string;

    /** Imports its code, a chunk of its own, and makes it. */
    load: () => Promise<IDrawing>;
}

/** Every drawing the page can open with. */
export const drawings: ReadonlyArray<IListedDrawing> = [
    { id: "atom", name: "Atom", theme: "Science", load: () => import("./atom").then(({ createAtom }) => createAtom()) },
    { id: "jupiter", name: "Jupiter", theme: "Planets", load: () => import("./jupiter").then(({ createJupiter }) => createJupiter()) }
];

/** Chooses one of a list at random, each as likely as the others. */
function chooseOne<T>(choices: ReadonlyArray<T>): T {
    return choices[Math.floor(Math.random() * choices.length)];
}

/** Picks a drawing at random: a theme first, then a drawing from it, so a theme with one drawing comes up as often as a theme with eight. */
export function pickDrawing(listed: ReadonlyArray<IListedDrawing>): IListedDrawing {
    const chosen = chooseOne([...new Set(listed.map(({ theme }) => theme))]);
    return chooseOne(listed.filter(({ theme }) => theme === chosen));
}
