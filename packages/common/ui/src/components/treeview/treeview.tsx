import React, { useState } from "react";

import { ICTreeviewNode } from "./model";
import { CTreeviewItem } from "./treeview-item";

interface ICTreeviewProps {
    /** The unique id of the treeview. */
    readonly id: string;
    /** The root nodes to display in the treeview. */
    readonly nodes: Array<ICTreeviewNode>;
    /** True if nodes should start expanded; default to false. */
    readonly defaultExpanded?: boolean;
    /** Called with a node when it is selected. */
    readonly onSelect?: (node: ICTreeviewNode) => void;
}

/** Defines the treeview component. */
export default function CTreeview({ id, nodes, defaultExpanded = false, onSelect }: ICTreeviewProps): React.JSX.Element {
    const [selectedId, setSelectedId] = useState<string | undefined>(undefined);

    const handleSelect = (node: ICTreeviewNode): void => {
        setSelectedId(node.id);
        onSelect?.(node);
    };

    return (
        <div id={id} className="c-treeview">
            {nodes.map(node => (
                <CTreeviewItem key={node.id} node={node} defaultExpanded={defaultExpanded} selectedId={selectedId} onSelect={handleSelect} />
            ))}
        </div>
    );
}