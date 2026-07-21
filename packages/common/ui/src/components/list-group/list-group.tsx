import * as React from "react";
import { CListGroupItem } from "./list-group-item";

export type ListGroupStyle = "flush" | "numbered" | "horizontal" | "none";

interface ICListGroupProps {
    /** An indicator on whether to style the  */
    readonly style?: ListGroupStyle;
    /** The list group items to display inside the list group. */
    readonly children: React.ReactNode;
}

/** A list group component. */
export default function CListGroup({ style = "none", children }: ICListGroupProps): React.JSX.Element {
    const getListGroupStyleClass = (style: ListGroupStyle): string | undefined => {
        const listGroupStyles: Record<string, string | undefined> = {
            flush: "list-group-flush",
            numbered: "list-group-numbered",
            horizontal: "list-group-horizontal",
            none: undefined
        };

        return listGroupStyles[style];
    };

    return (
        <div className={`list-group ${getListGroupStyleClass(style)}`}>
            {children}
        </div>
    );
}

CListGroup.Item = CListGroupItem;