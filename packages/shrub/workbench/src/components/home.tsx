import React from "react";
import { ModuleStatus } from "@common/module-loader";

import { ModuleMark } from "./module-mark";
import { useModules } from "./use-modules";

/** What the list says of a module, by where it is. */
const words: Readonly<Record<ModuleStatus, string>> = { failed: "Didn't load", loaded: "Loaded", loading: "Loading" };

/** The front page: the site's title over every module main.tsx lists, there from the first draw, each saying where it is. */
export const Home = (): React.JSX.Element => {
    const modules = useModules();

    return (
        <section id="workbench-home" className="home">
            <h1 className="home__title">Modules for <em>Shrub Core</em></h1>
            <ul className="home__list">
                {modules.map(({ name, status }) => (
                    <li key={name} id={`workbench-home__${name}`} className={`home__module home__module--${status}`}>
                        <span className="home__mark"><ModuleMark status={status} /></span>
                        {name} <span className="home__status">{words[status]}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
};
