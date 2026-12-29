import { growBranches, IBranches } from "./branches";
import { placeStars, IMapSize, IStar } from "./stars";
import { IPlacedModule } from "./tree";

/** Defines everything on the map but the names. */
export interface ILayout extends IBranches {
    /** The star of each module, the shell's included, by the module's name. */
    readonly stars: ReadonlyMap<string, IStar>;
}

/** Lays out the map of the modules `createTree` placed: the same every time for the same modules and size. */
export function createLayout(modules: ReadonlyArray<IPlacedModule>, shell: string, size: IMapSize): ILayout {
    const stars = placeStars(modules, shell, size);
    return { ...growBranches(modules, shell, stars, size), stars };
}
