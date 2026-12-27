import React from "react";

import { categories } from "../models/category";
import { HomeCategory } from "./home-category";
import { useModules } from "./use-modules";

/** The front page: the site's title over every module main.tsx lists, by category, there from the first draw. A category with no module yet is left out. */
export const Home = (): React.JSX.Element => {
    const modules = useModules();
    const groups = categories.map(category => ({ category, modules: modules.filter(module => module.category === category.id) }));

    return (
        <section id="workbench-home" className="home">
            <h1 className="home__title">Modules for <em>Shrub Core</em></h1>
            {groups.filter(group => group.modules.length > 0).map(group => <HomeCategory key={group.category.id} {...group} />)}
        </section>
    );
};
