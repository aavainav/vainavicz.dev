import React, { createRef } from "react";

interface ICTextAreaProps {
    /** The id to be set for the textarea. */
    readonly id: string;
    /** An optional placeholder for the textarea. */
    readonly placeholder?: string;
    /** The default number of rows to display before the textarea needs to scroll. */
    readonly rows: number;
    /** The value of the textarea component. */
    readonly value: string;

    /** The function to be called when a key has been pressed on the keyboard. */
    onKeyDown: (event: React.KeyboardEvent<HTMLTextAreaElement>) => void;
    /** The function be called when a value has changed. */
    onValueChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export default function CTextArea({ id, placeholder, rows, value, onKeyDown, onValueChange }: ICTextAreaProps): React.JSX.Element {
    const textareaRef: React.RefObject<HTMLTextAreaElement | null> = createRef<HTMLTextAreaElement | null>();

    /* componentDidUpdate(prevProps: ICTextAreaProps, prevState: ICTextAreaState) {
        if (prevProps.value !== this.props.value && this.textareaRef.current) {
            const textarea = this.textareaRef.current;
            textarea.style.height = "auto";
            textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
        }
    } */

    return (
        <div className="d-flex align-items-start w-100">
            <textarea
                id={id}
                ref={textareaRef}
                rows={rows}
                value={value}
                onChange={onValueChange}
                onKeyDown={onKeyDown}
                placeholder={placeholder}
                className="form-control search-input-textarea w-100 pe-3 py-2"
            />
        </div>
    );
}