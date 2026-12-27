import React from "react";
import { ModuleStatus } from "@common/module-loader";

import { ICategory } from "../models/category";
import { ISiteModule } from "../services/module";
import { ModuleMark } from "./module-mark";

/** Defines the category's props. */
export interface IHomeCategoryProps {
    /** The category. */
    readonly category: ICategory;
    /** The modules in it. */
    readonly modules: ISiteModule[];
}

/** What the list says of a module, by where it is. */
const words: Readonly<Record<ModuleStatus, string>> = { failed: "Didn't load", loaded: "Loaded", loading: "Loading" };

/** A category on the front page: its name and what it is for, beside its modules, each saying where it is. */
export const HomeCategory = ({ category, modules }: IHomeCategoryProps): React.JSX.Element => (
    <section id={`workbench-category__${category.id}`} className={`home__category category category--${category.id}`}>
        <div>
            <h2 className="home__name">{category.name}</h2>
            <p className="home__description">{category.description}</p>
        </div>
        <ul className="home__list">
            {modules.map(({ name, status }) => (
                <li key={name} id={`workbench-home__${name}`} className={`home__module home__module--${status}`}>
                    <span className="home__mark"><ModuleMark category={category.id} status={status} /></span>
                    {name} <span className="home__status">{words[status]}</span>
                </li>
            ))}
        </ul>
    </section>
);
