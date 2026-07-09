import * as React from "react";

import CButton from "../button";
import { ICDropdownItem } from "./dropdown-item";
import CDropdownMenu from "./dropdown-menu";

interface ICDropdownProps {
    readonly id: string;
    readonly text?: string;
    readonly items: Array<ICDropdownItem<any>>;
    readonly selectedItem: ICDropdownItem<any>;
}

interface ICDropdownState {
}

/** Defines the dropdown component. */
export default class CDropdown extends React.Component<ICDropdownProps, ICDropdownState> {
    render() {
        const { id, text, items } = this.props;

        return (
            <div id={id} className="dropdown">
                <CButton 
                    type="button"
                    variant="none"
                    size="md"
                    text={text}
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                />
                <CDropdownMenu items={items} />
            </div>
        );
    }
}