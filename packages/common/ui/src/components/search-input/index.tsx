import * as React from "react";
import CTextArea from "../form-textarea";

interface ICSearchInputProps {
    /** The id to be set for the textarea. */
    readonly id: string;
    /** An optional placeholder for the textarea. */
    readonly placeholder?: string;
    /** The default number of rows to display before the textarea needs to scroll. */
    readonly rows: number;
    /** The value of the textarea component. */
    readonly value: string;

    /** The function to be called when a key has been pressed down on the keyboard. */
    onKeyDown: (event: React.KeyboardEvent<HTMLTextAreaElement>) => void;
    /** The function to be called when submitting the search value. */
    onSubmit: (event?: React.SubmitEvent<HTMLFormElement>) => void;
    /** The function be called when a value has changed. */
    onValueChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

interface ICSearchInputState {
}

export default class CSearchInput extends React.Component<ICSearchInputProps, ICSearchInputState> {
    render() {
        const { id, placeholder, rows, value, onKeyDown, onSubmit, onValueChange } = this.props;
        const isEmpty = value === "";

        return (
            <div className="search-input-sticky-footer d-flex justify-content-center">
                <div className="search-input-input-pill w-100">
                    <form onSubmit={onSubmit} className="d-flex flex-column p-2 ps-4 pe-3">
                        
                        <div className="d-flex align-items-start w-100">
                            <CTextArea
                                id={id}
                                placeholder={placeholder}
                                rows={rows}
                                value={value}
                                onKeyDown={onKeyDown}
                                onValueChange={onValueChange}
                            />
                        </div>

                        <div className="d-flex align-items-center justify-content-between mt-2 pt-1">
                            <div className="d-flex align-items-center gap-1">                            
                                <button
                                    type="submit"
                                    disabled={isEmpty}
                                    className={`btn btn-search-input-icon ${!isEmpty ? "btn-submit-active" : ""}`}
                                    title="Submit"
                                >
                                    <i className="bi bi-send"></i>
                                </button>
                            </div>
                        </div>

                    </form>
                </div>
            </div>
        );
    }
}