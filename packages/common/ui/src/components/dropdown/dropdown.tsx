import * as React from "react";

import CButton from "../button";
import { ICDropdownItem } from "./dropdown-item";
import CDropdownMenu from "./dropdown-menu";
import CFormInput from "../form-input";

export type ICDropdownType = "button" | "input";

interface ICDropdownProps {
    /** The unique identifier used for the dropdown. */
    readonly id: string;
    /** The collection of items for the drop down. */
    readonly items: Array<ICDropdownItem<any>>;
    /** The item that is currently selected from the dropdown menu. */
    readonly selectedItem: ICDropdownItem<any>;
    /** An optional text to display. */
    readonly text?: string;
    /** The type of dropdown the component represents. */
    readonly type: ICDropdownType;
}

interface ICDropdownState {
    /** Whether to show the dropdown menu. */
    show: boolean;
}

/** Defines the dropdown component. */
export default class CDropdown extends React.Component<ICDropdownProps, ICDropdownState> {
    state: ICDropdownState = {
        show: false
    };

    render() {
        const {  id, items, selectedItem, type } = this.props;
        const { show } = this.state;

        return (
            <div id={id} className="dropdown">
                {type === "button" ? 
                    <CButton 
                        id={`dropdown-button-${id}`}
                        type="button"
                        variant="none"
                        size="md"
                        text={selectedItem.name}
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                        onClick={() => { this.setState({ show: !show })}}
                    /> : 
                    <CFormInput
                        id={`dropdown-input-${id}`}
                        onFocus={() => { this.setState({ show: !show })}}
                    />
                }
                <CDropdownMenu items={items} show={show} />
            </div>
        );
    }
}