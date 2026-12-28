import React from "react";
import { useService } from "@common/react";

import { ICategory } from "../models/category";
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

/** A category on the front page: its name and what it is for, beside its modules, each saying where it is. Pointing at one lights its branch of the shrub. */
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
                    <li
                        key={name}
                        id={`workbench-home__${name}`}
                        className={`home__module home__module--${status}`}
                        onPointerEnter={() => shrubService.pointAt(name)}
                        onPointerLeave={() => shrubService.pointAt(undefined)}
                    >
                        <span className="home__mark"><ModuleMark category={category.id} status={status} /></span>
                        {name} <span className="home__status">{statusNames[status]}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
};
