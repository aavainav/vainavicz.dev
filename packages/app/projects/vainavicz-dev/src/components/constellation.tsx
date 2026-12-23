import React from "react";

import { IComposedModule, IComposition } from "../services/composition";

/** Defines the constellation's props. */
export interface IConstellationProps {
    /** The name of the module whose star is chosen, if any. */
    readonly chosen?: string;
    /** What main.tsx puts together; it starts the workbench, so there is something to draw. */
    readonly composition: IComposition;

    /** Called with a star's module when the visitor chooses it, and with `undefined` when they choose the chosen one again. */
    onChoose: (name: string | undefined) => void;
}

/** Defines a body's props: a module's dot, in a faint ring. */
interface IBodyProps {
    /** Whether main.tsx lists the module, so its dot is filled rather than hollow. */
    readonly isListed: boolean;
    /** Where it is across the chart. */
    readonly x: number;
    /** Where it is down the chart. */
    readonly y: number;
}

/** Defines a module's star: where it sits, and how it is drawn. */
interface IStar {
    /** Whether it sits in the last column, so its name goes to its right, where there is room, rather than under it. */
    readonly isLast: boolean;
    /** How it is drawn. */
    readonly kind: StarKind;
    /** The module the star is. */
    readonly module: IComposedModule;
    /** Where it is across the chart. */
    readonly x: number;
    /** Where it is down the chart. */
    readonly y: number;
}

/** Defines a star's props. */
interface IStarProps {
    /** Whether it is the chosen star. */
    readonly isChosen: boolean;
    /** The star to draw. */
    readonly star: IStar;

    /** Called when the visitor chooses it: clicks it, or presses Enter or Space on it. */
    onChoose: () => void;
}

/** How a star is drawn: the workbench the bright star, a module between others a planet, and the rest bodies. */
type StarKind = "body" | "planet" | "sun";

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

/** Where a star's name sits under it, by how it is drawn. */
const nameDrops: Readonly<Record<StarKind, number>> = { body: 24, planet: 28, sun: 44 };

/** How far across each star of a column sits from the column's line, in turn, so the chart reads as stars rather than a grid. */
const offsets = [0, 12, 6, -10];

/** Where the chart's registration marks may sit: every 80 units, above the legend. */
const markColumns = [40, 120, 200, 280, 360, 440, 520];
const markRows = [20, 100, 180, 260, 340];

/** The module starting the workbench always loads, drawn as the bright star. */
const sun = "workbench";

/** The ring round the chosen star, by how it is drawn, clear of the star. */
const rings: Readonly<Record<StarKind, number>> = { body: 10, planet: 15, sun: 32 };

/** How far from a star a click still chooses it, by how it is drawn: more than a body's small dot. */
const targets: Readonly<Record<StarKind, number>> = { body: 14, planet: 16, sun: 26 };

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

/** A star's name for a screen reader: its module's, and whether main.tsx lists it. */
function toLabel(module: IComposedModule): string {
    return module.isListed ? module.name : `${module.name}, loaded for another module`;
}

/** Whether a key chooses a star, as it would press a button: Enter or Space. */
function isChoosing(key: string): boolean {
    return key === "Enter" || key === " ";
}

/** A module's dot in a faint ring: filled when main.tsx lists it, hollow when it loads only for another. */
function Body({ isListed, x, y }: IBodyProps): React.JSX.Element {
    return (
        <>
            <circle className="constellation__body-ring" cx={x} cy={y} r={7} />
            <circle className={isListed ? "constellation__body" : "constellation__body constellation__body--needed"} cx={x} cy={y} r={3} />
        </>
    );
}

/** What the marks mean, along the chart's foot. */
function Legend(): React.JSX.Element {
    const y = height - 12;
    return (
        <g aria-hidden="true">
            <Body isListed={true} x={14} y={y - 3} />
            <text className="constellation__name" x={28} y={y}>listed in main.tsx</text>
            <Body isListed={false} x={194} y={y - 3} />
            <text className="constellation__name" x={208} y={y}>loaded for another module</text>
            <path className="constellation__link" d={`M414 ${y - 3} H446`} />
            <text className="constellation__name" x={454} y={y}>needs</text>
        </g>
    );
}

/** A module's star, drawn by its kind, and its name: beside it in the last column, else under it. A button: choosing it shows its package's details. */
function Star({ isChosen, onChoose, star }: IStarProps): React.JSX.Element {
    const { isLast, kind, module, x, y } = star;
    const onKeyDown = (event: React.KeyboardEvent<SVGGElement>): void => {
        if (isChoosing(event.key)) {
            // the space bar would otherwise scroll the page
            event.preventDefault();
            onChoose();
        }
    };

    return (
        <g id={`vainavicz-dev-preview__star-${module.name}`} className="constellation__star" aria-label={toLabel(module)} aria-pressed={isChosen} role="button" tabIndex={0} onClick={onChoose} onKeyDown={onKeyDown}>
            <circle className="constellation__target" cx={x} cy={y} r={targets[kind]} />
            {kind === "sun" && (
                <>
                    <circle className="constellation__sun" cx={x} cy={y} r={26} />
                    <circle className="constellation__sun-core" cx={x} cy={y} r={4} />
                </>
            )}
            {kind === "planet" && (
                <>
                    <circle className={module.isListed ? "constellation__planet" : "constellation__planet constellation__planet--needed"} cx={x} cy={y} r={10} />
                    {module.isListed && <circle className="constellation__planet-core" cx={x} cy={y} r={2.5} />}
                </>
            )}
            {kind === "body" && <Body isListed={module.isListed} x={x} y={y} />}
            {isChosen && <circle className="constellation__chosen" cx={x} cy={y} r={rings[kind]} />}
            <text className={module.isListed ? "constellation__name constellation__name--listed" : "constellation__name"} textAnchor={isLast ? "start" : "middle"} x={isLast ? x + 14 : x} y={isLast ? y + 3 : y + nameDrops[kind]}>{module.name}</text>
        </g>
    );
}

/** vainavicz.dev's chart: each module main.tsx loads a star, in columns from the modules that need nothing to those nothing needs, with a line from each to the ones it needs. */
export default function Constellation({ chosen, composition, onChoose }: IConstellationProps): React.JSX.Element {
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
                <Star key={star.module.name} isChosen={star.module.name === chosen} star={star} onChoose={() => onChoose(star.module.name === chosen ? undefined : star.module.name)} />
            ))}
            <Legend />
        </svg>
    );
}
