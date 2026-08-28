import React, { useState } from "react";

import { ICTreeviewNode } from "./model";
import { CIcon } from "../icon";

interface ICTreeviewItemProps {
    /** The node to render for this item. */
    readonly node: ICTreeviewNode;
    /** True if the node should start expanded. */
    readonly defaultExpanded: boolean;
    /** The id of the currently selected node, if any. */
    readonly selectedId: string | undefined;
    /** Called with a node when its label is clicked. */
    readonly onSelect: (node: ICTreeviewNode) => void;
}

/** Defines a single recursive item in a treeview. */
export const CTreeviewItem = ({ node, defaultExpanded, selectedId, onSelect }: ICTreeviewItemProps): React.JSX.Element => {
    const hasChildren = !!node.children && node.children.length > 0;
    const [expanded, setExpanded] = useState<boolean>(defaultExpanded);

    return (
        <div className="c-treeview-item">
            <div className="c-treeview-item__row d-flex align-items-center" onClick={() => onSelect(node)}>
                {hasChildren ? (
                    <span className="c-treeview-item__toggle" onClick={event => { event.stopPropagation(); setExpanded(!expanded); }}>
                        <CIcon icon={expanded ? "dash-square" : "plus-square"} size="sm" />
                    </span>
                ) : (
                    <span className="c-treeview-item__toggle c-treeview-item__toggle--spacer" />
                )}
                <span className={`c-treeview-item__label ms-1${node.id === selectedId ? " selected" : ""}`}>{node.label}</span>
                {node.badge && <span className="badge text-bg-secondary ms-2">{node.badge}</span>}
            </div>
            {hasChildren && expanded && (
                <div className="c-treeview-item__children">
                    {node.children!.map(child => (
                        <CTreeviewItem key={child.id} node={child} defaultExpanded={defaultExpanded} selectedId={selectedId} onSelect={onSelect} />
                    ))}
                </div>
            )}
        </div>
    );
}
