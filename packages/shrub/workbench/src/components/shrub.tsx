import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router";
import { useObservableValue, useService } from "@common/react";

import { toModulePath } from "../models/module-path";
import { IShrubService } from "../services/shrub";

/** The site's drawing: a shrub of stars, with a branch for each module that grows as the module loads. As the module loads the branch sweeps in to its tip, a star, and the module's name shows over it, a link to the module's page. */
export const Shrub = (): React.JSX.Element => {
    const shrubService = useService<IShrubService>(IShrubService);
    const branches = useObservableValue(shrubService.branches);
    const canvas = useRef<HTMLCanvasElement>(null);
    const links = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!canvas.current || !links.current) {
            return;
        }

        return shrubService.draw(canvas.current, [...links.current.querySelectorAll("a")]);
    }, [shrubService]);

    return (
        <div id="workbench-shrub" className="shrub">
            <canvas ref={canvas} className="shrub__canvas" aria-hidden="true" />
            <nav ref={links} aria-label="Modules">
                {branches.map(({ category, hasArrived, name, status }) => (
                    <NavLink
                        key={name}
                        id={`workbench-shrub__${name}`}
                        className={`shrub__link shrub__link--${status} category--${category}${hasArrived ? " shrub__link--arrived" : ""}`}
                        onBlur={() => shrubService.pointAt(undefined)}
                        onFocus={() => shrubService.pointAt(name)}
                        onPointerEnter={() => shrubService.pointAt(name)}
                        onPointerLeave={() => shrubService.pointAt(undefined)}
                        to={toModulePath(name)}
                    >
                        <span className="shrub__name">
                            {name}
                            {status === "failed" && <span className="shrub__status"> didn't load</span>}
                        </span>
                    </NavLink>
                ))}
            </nav>
        </div>
    );
};
