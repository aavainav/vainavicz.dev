import React from "react";

import { IAppModule, IAppPage } from "../models/app";

import { ModuleDot } from "./module-dot";

/** Defines the app content's props. */
interface IAppContentProps {
    /** The modules the app needs, as the site read them. */
    readonly modules: ReadonlyArray<IAppModule>;
    /** What the app gave its page to show. */
    readonly page: IAppPage;
}

/** What an app gives its page to show: what it is, the facts about it, with the modules it needs after them, and a piece of its code, if it has one to show. */
export const AppContent = ({ modules, page }: IAppContentProps): React.JSX.Element => {
    const { description, facts, sample } = page;

    return (
        <div className="app-content">
            <p id="workbench-app__description" className="app-content__description">{description}</p>
            <dl id="workbench-app__facts" className="app-content__facts">
                {facts.map(({ link, name, value }) => (
                    <div key={name} className="app-content__fact">
                        <dt className="app-content__name">{name}</dt>
                        <dd className="app-content__value">
                            {link ? <a className="app-content__link" href={link} rel="noreferrer" target="_blank">{value} <span aria-hidden="true">↗</span></a> : value}
                        </dd>
                    </div>
                ))}
                {modules.length > 0 && (
                    <div className="app-content__fact">
                        <dt className="app-content__name">Modules</dt>
                        <dd className="app-content__value">
                            <ul id="workbench-app__modules" className="app-content__modules">
                                {modules.map(({ name, tone }) => <li key={name} className="app-content__module"><ModuleDot tone={tone} />{name}</li>)}
                            </ul>
                        </dd>
                    </div>
                )}
            </dl>
            {sample && (
                <figure id="workbench-app__sample" className="app-content__sample">
                    <figcaption className="app-content__file">From {sample.file}</figcaption>
                    {/* a long line scrolls in its frame, which the keyboard can reach to scroll it */}
                    <pre className="app-content__code" tabIndex={0} role="region" aria-label={`Code from ${sample.file}`}><code>{sample.code}</code></pre>
                </figure>
            )}
        </div>
    );
};
