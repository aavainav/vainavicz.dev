import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { Dock } from "@app/devtools";
import { useService } from "@common/react";

import { IAreaService } from "../services";
import { AreaRoutes } from "./area-routes";
import { ExplorerSkeleton } from "./explorer-skeleton";
import { Sky } from "./sky";
import { ThemeToggle } from "./theme-toggle";
import { useModulesLoading } from "./use-modules-loading";

/** Where the header's link to Adam's GitHub goes. */
const github = "https://github.com/aavainav";

/** The workbench: a header, an explorer with a section for every area, the editor each area's route draws in, and the row under them that holds the devtools' dock. It follows the areas as they register, and draws the explorer's skeleton until the first does, while modules are still loading. */
export default function Workbench(): React.JSX.Element {
    const areaService = useService<IAreaService>(IAreaService);
    const [areas, setAreas] = useState(() => areaService.getAreas());
    const loading = useModulesLoading();

    useEffect(() => {
        const listener = areaService.onChanged(setAreas);
        // an area can register between the first draw and now: catch up with it
        setAreas(areaService.getAreas());
        return () => listener.remove();
    }, [areaService]);

    return (
        <div id="workbench" className="workbench">
            <Sky />
            <header id="workbench-header" className="workbench__header">
                <Link id="workbench-header__brand" className="workbench__brand" to="/">vainavicz<span className="workbench__brand-tld">.dev</span></Link>
                <div className="workbench__tools">
                    <a id="workbench-header__github" className="workbench__github" href={github} rel="noreferrer" target="_blank">GitHub <span aria-hidden="true">↗</span></a>
                    <ThemeToggle />
                </div>
            </header>
            <nav id="workbench-explorer" className="workbench__explorer">
                {/* until the first area registers, the explorer's skeleton stands in for the sections to come */}
                {areas.length === 0 && loading && <ExplorerSkeleton />}
                {areas.map(area => (
                    <section key={area.name} id={`workbench-explorer__${area.name}`} className="workbench__explorer-section">
                        <h2 className="workbench__explorer-title">{area.menu.title}</h2>
                        {area.menu.items.map(item => (
                            <NavLink key={item.href} className="workbench__explorer-item" end to={item.href}>{item.title}</NavLink>
                        ))}
                    </section>
                ))}
            </nav>
            <main id="workbench-editor" className="workbench__editor">
                <AreaRoutes areas={areas} />
            </main>
            <div id="workbench-dock" className="workbench__dock">
                <Dock />
            </div>
        </div>
    );
}
