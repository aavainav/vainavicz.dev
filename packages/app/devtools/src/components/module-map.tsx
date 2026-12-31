import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";

import { placeLabels, ILabel } from "../map/label";
import { createLayout, ILayout } from "../map/layout";
import { IMapSize, IPoint } from "../map/stars";
import { statusWords, toToneClass, IAppModule } from "../models/module";

import { ModuleName } from "./module-name";

/** Defines the properties of the module map. */
export interface IModuleMapProps {
    /** Every module of the site's, the shell included. */
    readonly modules: ReadonlyArray<IAppModule>;
    /** The name of the module whose page is open; none on the main page. */
    readonly open?: string;
    /** The name of the module the pointer or the focus is on, wherever on the page that is. */
    readonly pointed?: string;

    /** Called with a module's name as the pointer or the focus reaches its star, and with nothing as it leaves. */
    onPoint: (name: string | undefined) => void;
}

/** Defines the map as it is drawn. */
interface IDrawing extends ILayout {
    /** Where each module's name goes, by the module's name. */
    readonly labels: ReadonlyMap<string, ILabel>;
}

/** How much a star grows while its module is pointed at or open, in px. */
const growth = 4;
/** The least a star's link reaches from its middle, in px, so it is easy to press. */
const reach = 22;
/** How thick a star's ring is, in px. */
const ringWidth = 2;

/** A class, with each of its modifiers that applies. */
function toClassName(name: string, modifiers: Readonly<Record<string, boolean | undefined>>): string {
    return [name, ...Object.keys(modifiers).filter(modifier => modifiers[modifier]).map(modifier => `${name}--${modifier}`)].join(" ");
}

/** Lays out the modules and their names on a map of the size given; nothing before the shell is known, as every branch starts there. */
function toDrawing(modules: ReadonlyArray<IAppModule>, size: IMapSize): IDrawing | undefined {
    const shell = modules.find(module => module.tone === "shell");
    if (!shell) {
        return undefined;
    }

    const placed = modules.flatMap(({ host, isRoot, name }) => host === undefined ? [] : [{ host, isRoot, name }]);
    const layout = createLayout(placed, shell.name, size);
    // these have their status under their name, which takes more room
    const noted = new Set(modules.filter(({ status }) => status !== "loaded").map(({ name }) => name));
    return { ...layout, labels: placeLabels(layout, size, noted) };
}

/** The points of a line, as SVG writes them. */
function toPoints(points: ReadonlyArray<IPoint>): string {
    return points.map(({ x, y }) => `${x},${y}`).join(" ");
}

/** The map of the site's modules: a star for each, a link to its page, on the branches that lead to it from the shell. The way to the module pointed at, or else to the open one, is lit. It fills the pane it is in, and is drawn again when that changes size. */
export const ModuleMap = ({ modules, open, pointed, onPoint }: IModuleMapProps): React.JSX.Element => {
    const [size, setSize] = useState<IMapSize>();
    const map = useRef<SVGSVGElement>(null);
    const drawing = useMemo(() => size && toDrawing(modules, size), [modules, size]);
    const byName = new Map(modules.map(module => [module.name, module]));

    // the shell has no way to light, so pointing at it leaves the open module's lit
    const lit = [pointed, open].find(name => name !== undefined && byName.get(name)?.host !== undefined);
    const isLit = (serves: ReadonlyArray<string>): boolean => lit !== undefined && serves.includes(lit);
    const isMarked = (name: string): boolean => name === lit || name === (pointed ?? open);

    // a branch keeps its module's tone when the module fails: the star says so
    const toBranchTone = (name: string): string => `devtools--tone-${byName.get(name)?.tone}`;
    const isFaint = (serves: ReadonlyArray<string>): boolean => serves.every(name => byName.get(name)?.status !== "loaded");

    useEffect(() => {
        if (!map.current) {
            return;
        }

        const observer = new ResizeObserver(([{ contentRect: { height, width } }]) => {
            // a hidden pane has no size, and nothing to draw
            if (height > 0 && width > 0) {
                setSize({ height, width });
            }
        });
        observer.observe(map.current);
        return () => observer.disconnect();
    }, []);

    return (
        <svg ref={map} className={toClassName("devtools-module-map", { crowded: drawing?.isCrowded, lit: lit !== undefined })}>
            {drawing?.lines.map(({ colorOf, isDashed, points, serves }, index) => (
                <polyline
                    key={index}
                    className={`${toClassName("devtools-module-map__line", { dashed: isDashed, faint: isFaint(serves), lit: isLit(serves) })} ${toBranchTone(colorOf)}`}
                    points={toPoints(points)}
                />
            ))}
            {drawing?.dots.map(({ colorOf, radius, serves, x, y }, index) => (
                <circle
                    key={index}
                    className={`${toClassName("devtools-module-map__dot", { lit: isLit(serves) })} ${toBranchTone(colorOf)}`}
                    cx={x}
                    cy={y}
                    r={radius}
                />
            ))}
            {modules.map(module => {
                const star = drawing?.stars.get(module.name);
                if (!star) {
                    return undefined;
                }

                const radius = isMarked(module.name) ? star.radius + growth : star.radius;
                return (
                    <Link
                        key={module.name}
                        id={`devtools-map__${module.name}`}
                        className={`devtools-module-map__star devtools-module-map__star--${module.status} ${toToneClass(module)}`}
                        aria-current={module.name === open ? "page" : undefined}
                        aria-label={`${module.name}, ${statusWords[module.status].toLowerCase()}`}
                        preventScrollReset
                        to={`/devtools/${module.name}`}
                        onBlur={() => onPoint(undefined)}
                        onFocus={() => onPoint(module.name)}
                        onPointerEnter={() => onPoint(module.name)}
                        onPointerLeave={() => onPoint(undefined)}
                    >
                        <circle className="devtools-module-map__target" cx={star.x} cy={star.y} r={Math.max(reach, radius + 4)} />
                        <circle className="devtools-module-map__ring" cx={star.x} cy={star.y} r={radius - ringWidth / 2} strokeWidth={ringWidth} />
                        {module.status === "loaded" && <circle className="devtools-module-map__core" cx={star.x} cy={star.y} r={star.radius * (isMarked(module.name) ? 0.575 : 0.375)} />}
                    </Link>
                );
            })}
            {/* after every star, so none is drawn over a name. a marked one comes last, as it may have no room of its own */}
            {[...modules].sort((a, b) => Number(isMarked(a.name)) - Number(isMarked(b.name))).map(module => {
                const label = drawing?.labels.get(module.name);
                return label && (!label.isHidden || isMarked(module.name)) && <ModuleName key={module.name} label={label} module={module} />;
            })}
        </svg>
    );
};
