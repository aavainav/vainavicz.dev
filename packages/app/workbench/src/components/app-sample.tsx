import React from "react";

/** Defines the app sample's props. */
export interface IAppSampleProps {
    /** The code, shown as written. */
    readonly code: string;
    /** The file it is from. */
    readonly file: string;
}

/** A piece of an app's code, on its page, under the name of the file it is from. */
export const AppSample = ({ code, file }: IAppSampleProps): React.JSX.Element => (
    <figure id="workbench-app__sample" className="app-sample">
        <figcaption className="app-sample__file">From {file}</figcaption>
        {/* a long line scrolls in its frame, which the keyboard can reach to scroll it */}
        <pre className="app-sample__code" tabIndex={0} role="region" aria-label={`Code from ${file}`}><code>{code}</code></pre>
    </figure>
);
