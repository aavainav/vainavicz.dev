import * as React from "react";
import CDropdown from "@common/ui/dist/components/dropdown/dropdown";
import { ICDropdownItem } from "@common/ui/dist/components/dropdown/dropdown-item";
import CTextArea from "@common/ui/dist/components/form-textarea";

interface ISearchInputProps {
    /** The id to be set for the textarea. */
    readonly id: string;
    /** If a list of items is provided then a dropdown will be rendered in the search input. */
    readonly items?: Array<ICDropdownItem<any>>;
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

interface ISearchInputState {
    selectedItem: ICDropdownItem<any>;
}

// TODO: Convert to functional component.
export default class SearchInput extends React.Component<ISearchInputProps, ISearchInputState> {
    state: ISearchInputState = {
        selectedItem: {
            name: "Report",
            value: ""
        }
    };

    render() {
        const { id, items, placeholder, rows, value, onKeyDown, onSubmit, onValueChange } = this.props;
        const { selectedItem } = this.state;
        const isEmpty = value === "";

        return (
            <div className="search-input-sticky-footer d-flex justify-content-center">
                <div className="search-input-input-pill w-100 shadow">
                    <form onSubmit={onSubmit} className="d-flex flex-row p-2 ps-4 pe-3">
                        
                        <div className="d-flex align-items-start w-100">
                            <CTextArea
                                id={`search-input-textarea-${id}`}
                                placeholder={placeholder}
                                rows={rows}
                                value={value}
                                onKeyDown={onKeyDown}
                                onValueChange={onValueChange}
                            />
                        </div>

                        <div className="d-flex align-items-center justify-content-between">
                            <div className="d-flex align-items-center gap-1">
                                {items && 
                                    <CDropdown
                                        id={`search-input-dropdown-${id}`}
                                        items={items}
                                        selectedItem={selectedItem}
                                        type="button"
                                    />
                                }
                                 
                                {/* TODO: Make this button a CButton component */}                           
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