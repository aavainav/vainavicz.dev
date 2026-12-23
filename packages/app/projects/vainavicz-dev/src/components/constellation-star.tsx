import React from "react";

import { IComposedModule } from "../services/composition";
import { ConstellationBody } from "./constellation-body";

/** Defines a module's star: where it sits, and how it is drawn. */
export interface IStar {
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
export interface IConstellationStarProps {
    /** Whether it is the chosen star. */
    readonly isChosen: boolean;
    /** The star to draw. */
    readonly star: IStar;

    /** Called when the visitor chooses it: clicks it, or presses Enter or Space on it. */
    onChoose: () => void;
}

/** How a star is drawn: the workbench the bright star, a module between others a planet, and the rest bodies. */
export type StarKind = "body" | "planet" | "sun";

/** Where a star's name sits under it, by how it is drawn. */
const nameDrops: Readonly<Record<StarKind, number>> = { body: 24, planet: 28, sun: 44 };

/** The ring round the chosen star, by how it is drawn, clear of the star. */
const rings: Readonly<Record<StarKind, number>> = { body: 10, planet: 15, sun: 32 };

/** How far from a star a click still chooses it, by how it is drawn: more than a body's small dot. */
const targets: Readonly<Record<StarKind, number>> = { body: 14, planet: 16, sun: 26 };

/** A star's name for a screen reader: its module's, and whether main.tsx lists it. */
function toLabel(module: IComposedModule): string {
    return module.isListed ? module.name : `${module.name}, loaded for another module`;
}

/** Whether a key chooses a star, as it would press a button: Enter or Space. */
function isChoosing(key: string): boolean {
    return key === "Enter" || key === " ";
}

/** A module's star, drawn by its kind, and its name: beside it in the last column, else under it. A button: choosing it shows its package's details. */
export const ConstellationStar = ({ isChosen, onChoose, star }: IConstellationStarProps): React.JSX.Element => {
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
            {kind === "body" && <ConstellationBody isListed={module.isListed} x={x} y={y} />}
            {isChosen && <circle className="constellation__chosen" cx={x} cy={y} r={rings[kind]} />}
            <text className={module.isListed ? "constellation__name constellation__name--listed" : "constellation__name"} textAnchor={isLast ? "start" : "middle"} x={isLast ? x + 14 : x} y={isLast ? y + 3 : y + nameDrops[kind]}>{module.name}</text>
        </g>
    );
};
