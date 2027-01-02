import React from "react";

/** Defines the app description's props. */
export interface IAppDescriptionProps {
    /** What the app is, in a sentence or two. */
    readonly children: React.ReactNode;
}

/** What an app is, first on its page. */
export const AppDescription = ({ children }: IAppDescriptionProps): React.JSX.Element => <p id="workbench-app__description" className="app-description">{children}</p>;
