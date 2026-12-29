import React, { useEffect, useRef } from "react";
import { useParams, Link } from "react-router";
import { useObservableValue, useService } from "@common/react";

import { categories } from "../models/category";
import { statusNames } from "../models/status";
import { IModuleService } from "../services/module";
import { INavigationService } from "../services/navigation";

import { ModuleContent } from "./module-content";
import { ModuleFailure } from "./module-failure";
import { ModuleMark } from "./module-mark";
import { ModuleSkeleton } from "./module-skeleton";
import { NotFound } from "./not-found";

/** A module's page, beside the shrub: its name, its category and where it is, over what the module gives it to show, the shape of that while the module loads, or a way to try again if it didn't. */
export const ModulePage = (): React.JSX.Element => {
    const moduleService = useService<IModuleService>(IModuleService);
    const navigationService = useService<INavigationService>(INavigationService);
    const { name } = useParams();
    const module = useObservableValue(moduleService.modules).find(each => each.name === name);
    const category = categories.find(each => each.id === module?.category);
    const title = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        // the link followed here is gone with its page, so the keyboard, and a screen reader, go on from the title; but
        // not when the site opens here, or the visitor comes back
        if (navigationService.isFollowed) {
            title.current?.focus();
        }
    }, [name, navigationService]);

    if (!module || !category) {
        return <NotFound />;
    }

    return (
        <article id="workbench-module" className={`module-page category--${category.id}`}>
            <div className="module-page__trail">
                <Link id="workbench-module__back" to="/">← All modules</Link>
                <span className="module-page__category">{category.name}</span>
            </div>
            <div className="module-page__heading">
                <span className="module-page__mark"><ModuleMark category={category.id} status={module.status} /></span>
                <h1 ref={title} id="workbench-module__name" className="module-page__name" tabIndex={-1}>{module.name}</h1>
            </div>
            <p id="workbench-module__status" className="module-page__status" role="status">{statusNames[module.status]}</p>
            {module.status === "failed" && <ModuleFailure />}
            {module.status === "loading" && <ModuleSkeleton />}
            {/* keyed by the module, so a demo starts afresh on each module's page */}
            {module.status === "loaded" && module.page && <ModuleContent key={module.name} page={module.page} />}
        </article>
    );
};
