import React from "react";
import { Link } from "react-router";
import { useService } from "@common/react";

import { ICategory } from "../models/category";
import { toModulePath } from "../models/module-path";
import { statusNames } from "../models/status";
import { ISiteModule } from "../services/module";
import { IShrubService } from "../services/shrub";

import { ModuleMark } from "./module-mark";

/** Defines the category's props. */
export interface IHomeCategoryProps {
    /** The category. */
    readonly category: ICategory;
    /** The modules in it. */
    readonly modules: ISiteModule[];
}

/** A category on the front page: its name and what it is for, beside its modules, each a link to its page, saying where the module is. Pointing at one lights its branch of the shrub. */
export const HomeCategory = ({ category, modules }: IHomeCategoryProps): React.JSX.Element => {
    const shrubService = useService<IShrubService>(IShrubService);

    return (
        <section id={`workbench-category__${category.id}`} className={`home__category category category--${category.id}`}>
            <div>
                <h2 className="home__name">{category.name}</h2>
                <p className="home__description">{category.description}</p>
            </div>
            <ul className="home__list">
                {modules.map(({ name, status }) => (
                    <li key={name}>
                        <Link
                            id={`workbench-home__${name}`}
                            className={`home__module home__module--${status}`}
                            onBlur={() => shrubService.pointAt(undefined)}
                            onFocus={() => shrubService.pointAt(name)}
                            onPointerEnter={() => shrubService.pointAt(name)}
                            onPointerLeave={() => shrubService.pointAt(undefined)}
                            to={toModulePath(name)}
                        >
                            <span className="home__mark"><ModuleMark category={category.id} status={status} /></span>
                            <span className="home__module-name">{name}</span> <span className="home__status">{statusNames[status]}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
};
