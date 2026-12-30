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

/** Every drawing the page can open with, each registered with the drawing picker as the workbench configures. */
export const drawings: ReadonlyArray<IListedDrawing> = [
    { id: "atom", name: "Atom", theme: "Science", load: () => import("./atom").then(({ createAtom }) => createAtom()) },
    { id: "jupiter", name: "Jupiter", theme: "Planets", load: () => import("./jupiter").then(({ createJupiter }) => createJupiter()) }
];
