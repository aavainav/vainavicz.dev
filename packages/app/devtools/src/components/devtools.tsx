import React, { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router";
import { useObservableValue, useService } from "@common/react";
import { IReactRouterService } from "@common/react-router";

import { IAppModule } from "../models/module";
import { IModuleService } from "../services/module";

import { MapSky } from "./map-sky";
import { ModuleList } from "./module-list";
import { ModuleMap } from "./module-map";
import { ModulePage } from "./module-page";

/** The devtools' page, in the shell's main area: the map of the site's modules beside the page the address opens. */
export default function Devtools(): React.JSX.Element {
    const moduleService = useService<IModuleService>(IModuleService);
    const routerService = useService<IReactRouterService>(IReactRouterService);
    const modules = useObservableValue<ReadonlyArray<IAppModule>>(moduleService.modules);
    const { name } = useParams();
    const [pointed, setPointed] = useState<string>();
    const side = useRef<HTMLDivElement>(null);
    const opened = modules.find(module => module.name === name);
    const shell = modules.find(module => module.tone === "shell");

    // a row goes with its page, before the pointer or the focus can leave it
    useEffect(() => setPointed(undefined), [name]);

    useEffect(() => {
        // the window keeps its place as a link opens a page, which can leave the page's top above it; going back, the
        // shell returns to where the window was
        if (routerService.getNavigationType() === "PUSH" && side.current && side.current.getBoundingClientRect().top < 0) {
            side.current.scrollIntoView();
        }
    }, [name, routerService]);

    return (
        <div id="devtools" className="devtools">
            <nav id="devtools-map" className="devtools__map" aria-label="Module map">
                <MapSky />
                <ModuleMap modules={modules} open={name} pointed={pointed} onPoint={setPointed} />
            </nav>
            {/* a pane of its own for each address, so its scroll starts at the top, however far down the last one was */}
            <div key={name} ref={side} id="devtools-side" className="devtools__side">
                {name !== undefined && !opened && (
                    <p id="devtools-missing" className="devtools__missing">
                        There is no module named {name}. <Link id="devtools-missing__home" className="devtools__home" preventScrollReset to="/devtools">See all the modules</Link>
                    </p>
                )}
                {name === undefined && shell && <ModuleList modules={modules} pointed={pointed} shell={shell} onPoint={setPointed} />}
                {opened && <ModulePage module={opened} modules={modules} onPoint={setPointed} />}
            </div>
        </div>
    );
}
