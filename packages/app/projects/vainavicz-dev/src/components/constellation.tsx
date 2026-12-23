import React from "react";

import { IComposedModule, IComposition } from "../services/composition";
import { ConstellationLegend } from "./constellation-legend";
import { IStar, ConstellationStar, StarKind } from "./constellation-star";

/** Defines the constellation's props. */
export interface IConstellationProps {
    /** The name of the module whose star is chosen, if any. */
    readonly chosen?: string;
    /** What main.tsx puts together; it starts the workbench, so there is something to draw. */
    readonly composition: IComposition;

    /** Called with a star's module when the visitor chooses it, and with `undefined` when they choose the chosen one again. */
    onChoose: (name: string | undefined) => void;
}

// the chart's geometry, in its 560 by 424 units
const width = 560;
const height = 424;

/** Where the first column sits, and the most room between columns. */
const firstColumn = 48;
const columnGap = 109;

/** The height every column centres on, the most it spreads over, and the most room between the stars of one. */
const middle = 220;
const spread = 300;
const rowGap = 140;

/** The room the last column's names take beside their stars: the longest name, and the most a star sits off its column. */
const nameRoom = 200;

/** How far across each star of a column sits from the column's line, in turn, so the chart reads as stars rather than a grid. */
const offsets = [0, 12, 6, -10];

/** Where the chart's registration marks may sit: every 80 units, above the legend. */
const markColumns = [40, 120, 200, 280, 360, 440, 520];
const markRows = [20, 100, 180, 260, 340];

/** The module starting the workbench always loads, drawn as the bright star. */
const sun = "workbench";

/** Each module's column: the first for a module that needs nothing, else one past the furthest of those it needs. The modules come in shrub's order, so the ones a module needs come before it. */
function toColumns(modules: ReadonlyArray<IComposedModule>): ReadonlyMap<string, number> {
    return modules.reduce((columns, module) => new Map([...columns, [module.name, Math.max(-1, ...module.dependencies.map(name => columns.get(name) ?? 0)) + 1]]), new Map<string, number>());
}

/** How a module's star is drawn: the workbench the bright star, a module that needs others and is needed a planet, the rest bodies. */
function toKind(module: IComposedModule, needed: ReadonlySet<string>): StarKind {
    if (module.name === sun) {
        return "sun";
    }

    return module.dependencies.length > 0 && needed.has(module.name) ? "planet" : "body";
}

/** Each module's star: its column across, spaced so the last column's names fit; its place down the column, spread evenly about the middle; and how it is drawn. */
function toStars(modules: ReadonlyArray<IComposedModule>): IStar[] {
    const columns = toColumns(modules);
    const last = Math.max(...columns.values());
    const step = last > 0 ? Math.min(columnGap, (width - firstColumn - nameRoom) / last) : 0;
    const needed = new Set(modules.flatMap(module => module.dependencies));
    return modules.map(module => {
        const column = columns.get(module.name) ?? 0;
        const neighbours = modules.filter(each => columns.get(each.name) === column);
        const index = neighbours.indexOf(module);
        const gap = neighbours.length > 1 ? Math.min(rowGap, spread / (neighbours.length - 1)) : 0;
        return {
            isLast: column === last,
            kind: toKind(module, needed),
            module,
            x: firstColumn + column * step + offsets[index % offsets.length],
            y: middle + (index - (neighbours.length - 1) / 2) * gap
        };
    });
}

/** Whether a registration mark at (x, y) is clear of every star, and of the names beside the last column's. */
function isClear(x: number, y: number, stars: ReadonlyArray<IStar>): boolean {
    return stars.every(star => (Math.abs(star.x - x) > 60 || Math.abs(star.y - y) > 40) && (!star.isLast || x < star.x || x > star.x + nameRoom || Math.abs(star.y - y) > 16));
}

/** vainavicz.dev's chart: each module main.tsx loads a star, in columns from the modules that need nothing to those nothing needs, with a line from each to the ones it needs. */
export const Constellation = ({ chosen, composition, onChoose }: IConstellationProps): React.JSX.Element => {
    const stars = toStars(composition.modules);
    const places = new Map(stars.map(star => [star.module.name, star]));
    return (
        <svg className="constellation__chart" aria-label="What main.tsx loads" fill="none" role="group" viewBox={`0 0 ${width} ${height}`}>
            <g aria-hidden="true">
                {markColumns.flatMap(x => markRows.filter(y => isClear(x, y, stars)).map(y => (
                    <path key={`${x} ${y}`} className="constellation__mark" d={`M${x - 4} ${y} H${x + 4} M${x} ${y - 4} V${y + 4}`} />
                )))}
            </g>
            <g id="vainavicz-dev-preview__links" aria-hidden="true">
                {stars.flatMap(star => star.module.dependencies.flatMap(name => {
                    const needed = places.get(name);
                    if (needed === undefined) {
                        return [];
                    }

                    const isLit = star.module.name === chosen || name === chosen;
                    return [<path key={`${star.module.name} ${name}`} className={isLit ? "constellation__link constellation__link--lit" : "constellation__link"} d={`M${star.x} ${star.y} L${needed.x} ${needed.y}`} />];
                }))}
            </g>
            {stars.map(star => (
                <ConstellationStar key={star.module.name} isChosen={star.module.name === chosen} star={star} onChoose={() => onChoose(star.module.name === chosen ? undefined : star.module.name)} />
            ))}
            <ConstellationLegend y={height - 12} />
        </svg>
    );
};
