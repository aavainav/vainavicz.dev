import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";

import { placeLabels, ILabel } from "../map/label";
import { createLayout, ILayout } from "../map/layout";
import { IMapSize, IPoint } from "../map/stars";
import { statusWords, toToneClass, IAppModule } from "../models/module";

import { ModuleName } from "./module-name";

/** Defines the properties of the module map. */
export interface IModuleMapProps {
    /** Every module of the app's, the shell included. */
    readonly modules: ReadonlyArray<IAppModule>;
}

/** Defines the map as it is drawn. */
interface IDrawing extends ILayout {
    /** Where each module's name goes, by the module's name. */
    readonly labels: ReadonlyMap<string, ILabel>;
}

/** The least a star's link reaches from its middle, in px, so it is easy to press. */
const reach = 22;
/** How thick a star's ring is, in px. */
const ringWidth = 2;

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

/** The map of the app's modules: a star for each, a link to its page, on the branches that lead to it from the shell. It fills the pane it is in, and is drawn again when that changes size. */
export const ModuleMap = ({ modules }: IModuleMapProps): React.JSX.Element => {
    const [size, setSize] = useState<IMapSize>();
    const map = useRef<SVGSVGElement>(null);
    const drawing = useMemo(() => size && toDrawing(modules, size), [modules, size]);
    const byName = new Map(modules.map(module => [module.name, module]));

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
        <svg ref={map} className={drawing?.isCrowded ? "devtools-module-map devtools-module-map--crowded" : "devtools-module-map"}>
            {drawing?.lines.map(({ colorOf, isDashed, points, serves }, index) => (
                <polyline
                    key={index}
                    className={`devtools-module-map__line ${toBranchTone(colorOf)}${isDashed ? " devtools-module-map__line--dashed" : ""}${isFaint(serves) ? " devtools-module-map__line--faint" : ""}`}
                    points={toPoints(points)}
                />
            ))}
            {drawing?.dots.map(({ colorOf, radius, x, y }, index) => (
                <circle key={index} className={`devtools-module-map__dot ${toBranchTone(colorOf)}`} cx={x} cy={y} r={radius} />
            ))}
            {modules.map(module => {
                const star = drawing?.stars.get(module.name);
                return star && (
                    <Link
                        key={module.name}
                        id={`devtools-map__${module.name}`}
                        className={`devtools-module-map__star devtools-module-map__star--${module.status} ${toToneClass(module)}`}
                        aria-label={`${module.name}, ${statusWords[module.status].toLowerCase()}`}
                        to={`/devtools/${module.name}`}
                    >
                        <circle className="devtools-module-map__target" cx={star.x} cy={star.y} r={Math.max(reach, star.radius + 4)} />
                        <circle className="devtools-module-map__ring" cx={star.x} cy={star.y} r={star.radius - ringWidth / 2} strokeWidth={ringWidth} />
                        {module.status === "loaded" && <circle className="devtools-module-map__core" cx={star.x} cy={star.y} r={star.radius * 0.375} />}
                    </Link>
                );
            })}
            {/* after every star, so none is drawn over a name */}
            {modules.map(module => {
                const label = drawing?.labels.get(module.name);
                return label && !label.isHidden && <ModuleName key={module.name} label={label} module={module} />;
            })}
        </svg>
    );
};
