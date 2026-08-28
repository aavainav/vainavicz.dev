import React, { useState } from "react";

import { ICTreeviewNode } from "./model";
import { CIcon } from "../icon";

interface ICTreeviewItemProps {
    /** The node to render for this item. */
    readonly node: ICTreeviewNode;
    /** True if the node should start expanded. */
    readonly defaultExpanded: boolean;
}

/** Defines a single recursive item in a treeview. */
export default function CTreeviewItem({ node, defaultExpanded }: ICTreeviewItemProps): React.JSX.Element {
    const hasChildren = !!node.children && node.children.length > 0;
    const [expanded, setExpanded] = useState<boolean>(defaultExpanded);

    return (
        <div className="c-treeview-item">
            <div className={`d-flex align-items-center${hasChildren ? " cursor-pointer" : ""}`} onClick={() => hasChildren && setExpanded(!expanded)}>
                {hasChildren ? (
                    <CIcon icon={expanded ? "chevron-down" : "chevron-right"} size="sm" />
                ) : (
                    <span className="d-inline-block" style={{ width: "1rem" }} />
                )}
                <span className="ms-1">{node.label}</span>
                {node.badge && <span className="badge text-bg-secondary ms-2">{node.badge}</span>}
            </div>
            {hasChildren && expanded && (
                <div className="ps-4">
                    {node.children!.map(child => (
                        <CTreeviewItem key={child.id} node={child} defaultExpanded={defaultExpanded} />
                    ))}
                </div>
            )}
        </div>
    );
}
