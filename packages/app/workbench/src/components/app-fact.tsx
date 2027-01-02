import React from "react";

/** Defines the app fact's props. */
export interface IAppFactProps {
    /** What there is to know: `React and TypeScript`. */
    readonly children: React.ReactNode;
    /** Where it links to, off the site; none for one that is no link. */
    readonly link?: string;
    /** What it is about: `Built with`. */
    readonly name: string;
}

/** A fact about an app, in an `AppFacts`: its name, then what there is to know. */
export const AppFact = ({ children, link, name }: IAppFactProps): React.JSX.Element => (
    <div className="app-facts__fact">
        <dt className="app-facts__name">{name}</dt>
        <dd className="app-facts__value">
            {link ? <a className="app-facts__link" href={link} rel="noreferrer" target="_blank">{children} <span aria-hidden="true">↗</span></a> : children}
        </dd>
    </div>
);
