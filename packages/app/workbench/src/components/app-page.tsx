import React, { useEffect, useRef } from "react";
import { useParams, Link } from "react-router";
import { IModuleEntry, IModuleStatusService, ModuleStatus } from "@common/module-loader";
import { useObservableValue, useService } from "@common/react";
import { IReactRouterService } from "@common/react-router";

import { ISiteApp } from "../models/app";
import { IAppService } from "../services/app";

import { AppContent } from "./app-content";

/** Defines what an app's page says when it has no content to show. */
interface IAppPageWords {
    /** What it says under the title. */
    readonly text: string;
    /** Its title. */
    readonly title: string;
}

/** What the page says without content: the app's name once it has registered; until then, where the module the address names is, if main.tsx lists one. */
function toWords(app: ISiteApp | undefined, status: ModuleStatus | undefined): IAppPageWords {
    if (app) {
        return { text: "There’s more to come here.", title: app.title };
    }

    if (status === "loading") {
        return { text: "This app is on its way.", title: "Loading…" };
    }

    if (status === "failed") {
        return { text: "Reload the page to try again.", title: "This app didn’t load" };
    }

    return { text: "There is no app at this address.", title: "Nothing here" };
}

/** An app's page, in the main area: its name, what its module gave the page to show, and a way back to the front page. It opens before its app has registered, and says so if the app doesn't load or there is none. */
export const AppPage = (): React.JSX.Element => {
    const appService = useService<IAppService>(IAppService);
    const moduleStatusService = useService<IModuleStatusService>(IModuleStatusService);
    const routerService = useService<IReactRouterService>(IReactRouterService);
    const { id } = useParams();
    const apps = useObservableValue<ReadonlyArray<ISiteApp>>(appService.apps);
    const entries = useObservableValue<ReadonlyArray<IModuleEntry>>(moduleStatusService.entries);
    const heading = useRef<HTMLHeadingElement>(null);
    const app = apps.find(each => each.id === id);
    const { text, title } = toWords(app, entries.find(({ isListed, name }) => isListed && name === id)?.status);

    useEffect(() => {
        // the link followed here is gone with its page, so the keyboard, and a screen reader, go on from the title; but
        // not when the site opens here, or the visitor comes back
        if (routerService.getNavigationType() === "PUSH") {
            // the shell scrolls the page to its top, which the focus would otherwise move to the title
            heading.current?.focus({ preventScroll: true });
        }
    }, [id, routerService]);

    return (
        <article id="workbench-app" className="app-page">
            <Link id="workbench-app__back" className="app-page__back" to="/">← All apps</Link>
            <h1 ref={heading} id="workbench-app__title" className="app-page__title" tabIndex={-1}>{title}</h1>
            {app?.page ? <AppContent modules={app.modules} page={app.page} /> : <p id="workbench-app__text" className="app-page__text">{text}</p>}
        </article>
    );
};
