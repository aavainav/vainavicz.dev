import React from "react";
import { Link } from "react-router";

import { Details } from "./details";
import { Home } from "./home";
import { ModuleCount } from "./module-count";
import { Shrub } from "./shrub";

/** Where the header's link goes: shrub's repository, its author's. */
const github = "https://github.com/jjvainav/shrub";

/** The shell: a header, the shrub, which grows as the modules load, and its details beside the front page, and a footer that counts the modules as they load. Nothing in it waits for a module. */
export const Workbench = (): React.JSX.Element => (
    <div id="workbench" className="workbench">
        <header id="workbench-header" className="workbench__header">
            <Link id="workbench-header__brand" className="workbench__brand" to="/">Shrub</Link>
            <a id="workbench-header__github" className="workbench__github" href={github} rel="noreferrer" target="_blank">GitHub</a>
        </header>
        <div id="workbench-drawing" className="workbench__drawing">
            <Shrub />
            <Details />
        </div>
        <main id="workbench-main" className="workbench__main">
            <Home />
        </main>
        <footer id="workbench-footer" className="workbench__footer">
            <ModuleCount />
            <span>@shrub/core by Jeremy Vainavicz · © {new Date().getFullYear()} Adam</span>
        </footer>
    </div>
);
