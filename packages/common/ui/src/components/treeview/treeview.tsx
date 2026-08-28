import React from "react";

import { ICTreeviewNode } from "./model";
import CTreeviewItem from "./treeview-item";

interface ICTreeviewProps {
    /** The unique id of the treeview. */
    readonly id: string;
    /** The root nodes to display in the treeview. */
    readonly nodes: Array<ICTreeviewNode>;
    /** True if nodes should start expanded; default to false. */
    readonly defaultExpanded?: boolean;
}

/** Defines the treeview component. */
export default function CTreeview({ id, nodes, defaultExpanded = false }: ICTreeviewProps): React.JSX.Element {
    return (
        <div id={id} className="c-treeview">
            {nodes.map(node => (
                <CTreeviewItem key={node.id} node={node} defaultExpanded={defaultExpanded} />
            ))}
        </div>
    );
}
