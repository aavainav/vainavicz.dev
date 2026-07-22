import * as React from "react";
import { CListGroupItem } from "./list-group-item";

export type ListGroupType = "flush" | "numbered" | "horizontal" | "none";

interface ICListGroupProps {
    /** An optional property to set the listgroup type. Defaults to none. */
    readonly type?: ListGroupType;
    /** The list group items to display inside the list group. */
    readonly children: React.ReactNode;
}

/** A list group component. */
export default function CListGroup({ type = "none", children }: ICListGroupProps): React.JSX.Element {
    const getListGroupTypeClass = (type: ListGroupType): string | undefined => {
        const listGroupTypes: Record<string, string | undefined> = {
            flush: "list-group-flush",
            numbered: "list-group-numbered",
            horizontal: "list-group-horizontal",
            none: undefined
        };

        return listGroupTypes[type];
    };

    return (
        <div className={`list-group ${getListGroupTypeClass(type)}`}>
            {children}
        </div>
    );
}

CListGroup.Item = CListGroupItem;