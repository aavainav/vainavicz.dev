import * as React from "react";

export interface ICListGroupItemProps {
    /** The children nodes to display inside the list group item. */
    readonly children?: React.ReactNode;
    /** An optional on click event handler for the list group item. */
    readonly onClick?: () => void;
}

/** A list group component. */
export const CListGroupItem = ({ children, onClick }: ICListGroupItemProps): React.JSX.Element => {
    return (
        <button type="button" className="list-group-item list-group-item-action" onClick={onClick}>
            {children}
        </button>
    );
}