import React from "react";
import { IProjectPreviewProps, PreviewFrame } from "@areas/workspace";

import { source as written } from "../source";

/** What atom.forms draws beside its file: its preview page, built in atom.forms and copied here by `yarn previews`, running the file as the visitor has it. */
export default function Preview({ source }: IProjectPreviewProps): React.JSX.Element {
    return <PreviewFrame address="/previews/atom-forms/index.html" source={source} title="atom.forms preview" written={written} />;
}
