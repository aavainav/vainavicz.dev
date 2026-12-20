import React from "react";
import { useService } from "@common/react";

import { IHighlightService } from "../services";

/** Defines the code view's props. */
export interface ICodeProps {
    /** The code to show. */
    readonly source: string;
}

/** Code, coloured, one numbered line at a time. */
export default function Code({ source }: ICodeProps): React.JSX.Element {
    const lines = useService<IHighlightService>(IHighlightService).highlight(source);

    return (
        <div id="workspace-code" className="code">
            {lines.map((tokens, index) => (
                <div key={index} className="code__line">
                    <span className="code__number" aria-hidden="true">{index + 1}</span>
                    <code className="code__text">
                        {tokens.map((token, tokenIndex) => <span key={tokenIndex} className={`code__token code__token--${token.kind}`}>{token.text}</span>)}
                    </code>
                </div>
            ))}
        </div>
    );
}
