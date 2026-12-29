import React from "react";
import { useObservableValue, useService } from "@common/react";

import { categories } from "../models/category";
import { IModuleService } from "../services/module";

import { HomeCategory } from "./home-category";

/** The front page: the site's title over every module main.tsx lists, by category, there from the first draw. A category with no module yet is left out. */
export const Home = (): React.JSX.Element => {
    const moduleService = useService<IModuleService>(IModuleService);
    const modules = useObservableValue(moduleService.modules);
    const groups = categories.map(category => ({ category, modules: modules.filter(module => module.category === category.id) }));

    return (
        <section id="workbench-home" className="home">
            <h1 className="home__title">Modules for <em>Shrub Core</em></h1>
            {groups.filter(group => group.modules.length > 0).map(group => <HomeCategory key={group.category.id} {...group} />)}
        </section>
    );
};
