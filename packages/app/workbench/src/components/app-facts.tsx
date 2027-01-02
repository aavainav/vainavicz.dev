import React from "react";

/** Defines the app facts' props. */
export interface IAppFactsProps {
    /** The facts, each an `AppFact`. */
    readonly children: React.ReactNode;
}

/** What there is to know about an app, on its page: a list of facts, one under another. */
export const AppFacts = ({ children }: IAppFactsProps): React.JSX.Element => <dl id="workbench-app__facts" className="app-facts">{children}</dl>;
