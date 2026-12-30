import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { useObservableValue, useService } from "@common/react";

import { IAppModule } from "../models/module";
import { IModuleService } from "../services/module";

import { MapSky } from "./map-sky";
import { ModuleList } from "./module-list";
import { ModuleMap } from "./module-map";
import { ModulePage } from "./module-page";

/** The devtools' page: a header, the map of the app's modules beside the page the address opens, and a footer that counts the modules as they load. */
export default function Devtools(): React.JSX.Element {
    const moduleService = useService<IModuleService>(IModuleService);
    const modules = useObservableValue<ReadonlyArray<IAppModule>>(moduleService.modules);
    const { name } = useParams();
    const [pointed, setPointed] = useState<string>();
    const failed = modules.filter(module => module.status === "failed").length;
    const loaded = modules.filter(module => module.status === "loaded").length;
    const opened = modules.find(module => module.name === name);
    const shell = modules.find(module => module.tone === "shell");

    // a row goes with its page, before the pointer or the focus can leave it
    useEffect(() => setPointed(undefined), [name]);

    return (
        <div id="devtools" className="devtools">
            <header id="devtools-header" className="devtools__header">
                <Link id="devtools-header__brand" className="devtools__brand" to="/devtools">
                    <span className="devtools__name">Shrub</span>{" "}
                    <span className="devtools__kind">devtools</span>
                </Link>
            </header>
            <div className="devtools__main">
                <nav id="devtools-map" className="devtools__map" aria-label="Module map">
                    <MapSky />
                    <ModuleMap modules={modules} open={name} pointed={pointed} onPoint={setPointed} />
                </nav>
                {/* a pane of its own for each address, so a page opens at its top, however far down the last one was */}
                <main key={name} id="devtools-side" className="devtools__side">
                    {name !== undefined && !opened && (
                        <p id="devtools-missing" className="devtools__missing">
                            There is no module named {name}. <Link id="devtools-missing__home" className="devtools__home" to="/devtools">See all the modules</Link>
                        </p>
                    )}
                    {name === undefined && shell && <ModuleList modules={modules} pointed={pointed} shell={shell} onPoint={setPointed} />}
                    {opened && <ModulePage module={opened} modules={modules} onPoint={setPointed} />}
                </main>
            </div>
            <footer id="devtools-footer" className="devtools__footer">
                <span className={failed > 0 ? "devtools__ring devtools--failed" : "devtools__ring"} aria-hidden="true" />
                <span id="devtools-footer__count" role="status">
                    {loaded} of {modules.length} modules loaded
                    {failed > 0 && <span className="devtools__failures"> · {failed} didn't load</span>}
                </span>
            </footer>
        </div>
    );
}
