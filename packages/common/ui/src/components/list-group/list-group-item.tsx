import * as React from "react";

export interface ICListGroupItemProps {
}

/** A list group component. */
export const CListGroupItem = ({ children }: React.PropsWithChildren<ICListGroupItemProps>): React.JSX.Element => {
    return (
        <li className="list-group-item">
            {children}
        </li>
    );
}