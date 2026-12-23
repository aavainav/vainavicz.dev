import React from "react";
import { useService } from "@common/react";

import { IHighlightService } from "../services";
import { CodeInput } from "./code-input";

/** Defines the code view's props. */
export interface ICodeProps {
    /** Names the code to screen readers when it can be edited: its file's name. */
    readonly label: string;
    /** The code to show. */
    readonly source: string;

    /** Takes the code each time the visitor edits it; without it, the code is read-only. */
    onChange?: (source: string) => void;
}

/** Code, coloured, one numbered line at a time; given `onChange`, the visitor can edit it, in a box laid over the colours. */
export const Code = ({ label, onChange, source }: ICodeProps): React.JSX.Element => {
    const lines = useService<IHighlightService>(IHighlightService).highlight(source);

    return (
        <div id="workspace-code" className="code">
            {/* the box over the colours holds the same text, so screen readers read that and skip these */}
            <div className="code__lines" aria-hidden={onChange ? true : undefined}>
                {lines.map((tokens, index) => (
                    <div key={index} className="code__line">
                        <span className="code__number" aria-hidden="true">{index + 1}</span>
                        <code className="code__text">
                            {tokens.map((token, tokenIndex) => <span key={tokenIndex} className={`code__token code__token--${token.kind}`}>{token.text}</span>)}
                        </code>
                    </div>
                ))}
            </div>
            {onChange && <CodeInput label={label} onChange={onChange} source={source} />}
        </div>
    );
};
