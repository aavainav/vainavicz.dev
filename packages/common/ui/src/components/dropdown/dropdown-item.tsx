import * as React from "react";
import CButton from "../button";

export interface ICDropdownItem<T> {
    /** The name for the value. */
    readonly name: string;
    /** The value to be set when selected. */
    readonly value: T;
}

interface ICDropdownItemProps {
    readonly id: string;
    readonly item: ICDropdownItem<any>;
    /** The button on click handler. */
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

interface ICDropdownItemState {
}

export default class CDropdownItem extends React.Component<ICDropdownItemProps, ICDropdownItemState> {
    render() {
        const { id, item, onClick } = this.props;

        return (
            <li id={id}>
                <CButton 
                    id={`dropdown-button__item-${id}`}
                    type="button"
                    variant="none"
                    size="md"
                    text={item.name}
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    onClick={onClick}
                />
            </li>
        );
    }
}