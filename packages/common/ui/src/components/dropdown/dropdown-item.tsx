import * as React from "react";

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
    onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

interface ICDropdownItemState {
}

export default class CDropdownItem extends React.Component<ICDropdownItemProps, ICDropdownItemState> {
    render() {
        const { id, item, onClick } = this.props;

        return (
            <li id={id}>
                <a 
                    className="dropdown-item" 
                    href="#" 
                    onClick={onClick} 
                    type="button"
                >
                        {item.name}
                </a>
            </li>
        );
    }
}