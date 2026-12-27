import React, { useEffect, useRef, useState } from "react";
import { useService } from "@common/react";

import { IShrubService } from "../services/shrub";

/** The site's drawing: a shrub of stars, with a branch for each module that grows as the module loads. Once a branch reaches its tip its module's name shows over it, a link to the module's row on the front page. */
export const Shrub = (): React.JSX.Element => {
    const shrubService = useService<IShrubService>(IShrubService);
    const [branches, setBranches] = useState(() => shrubService.getBranches());
    const canvas = useRef<HTMLCanvasElement>(null);
    const links = useRef<HTMLElement>(null);

    useEffect(() => {
        const listener = shrubService.onChanged(setBranches);
        // a module can load or fail between the first draw and now: catch up with it
        setBranches(shrubService.getBranches());
        return () => listener.remove();
    }, [shrubService]);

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
                {branches.map(({ category, hasArrived, name, status }, index) => (
                    <a
                        key={name}
                        id={`workbench-shrub__${name}`}
                        className={`shrub__link shrub__link--${status} category--${category}${hasArrived ? " shrub__link--arrived" : ""}`}
                        href={`#workbench-home__${name}`}
                        onBlur={() => shrubService.pointAt(undefined)}
                        onFocus={() => shrubService.pointAt(index)}
                        onPointerEnter={() => shrubService.pointAt(index)}
                        onPointerLeave={() => shrubService.pointAt(undefined)}
                    >
                        <span className="shrub__name">
                            {name}
                            {status === "failed" && <span className="shrub__status"> didn't load</span>}
                        </span>
                    </a>
                ))}
            </nav>
        </div>
    );
};
