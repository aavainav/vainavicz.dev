/** Defines a single node to display in a treeview. */
export interface ICTreeviewNode {
    /** A unique id for the node, scoped to its siblings. */
    readonly id: string;
    /** The label to display for the node. */
    readonly label: string;
    /** An optional badge to display alongside the label, e.g. a type or value. */
    readonly badge?: string;
    /** The child nodes nested under this node. */
    readonly children?: Array<ICTreeviewNode>;
    /** Optional consumer-defined data to associate with this node. */
    readonly data?: unknown;
}
