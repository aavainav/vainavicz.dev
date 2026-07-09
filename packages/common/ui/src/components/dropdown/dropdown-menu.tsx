import * as React from "react";

import CDropdownItem, { ICDropdownItem } from "./dropdown-item";

interface ICDropdownMenuProps {
    readonly items: Array<ICDropdownItem<any>>;
}

interface ICDropdownMenuState {
}

export default class CDropdownMenu extends React.Component<ICDropdownMenuProps, ICDropdownMenuState> {
    render() {
        const { items } = this.props;

        return (
            <ul className="dropdown-menu">
                {items.map(item => {
                    return <CDropdownItem
                        id={item.name}
                        item={item}
                        key={item.name}
                    />
                })}
            </ul>
        );
    }
}