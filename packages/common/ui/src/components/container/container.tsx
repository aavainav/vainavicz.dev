import * as React from "react";

export type CContainerType = "normal" | "fluid";
export type COrientation = "horizontal" | "vertical";

interface ICContainerProps {
    /** An indicator on whether the container should fill the full height of the viewport. Default to false. */
    readonly fill?: boolean;
    /** The direction in which the child elements are displayed. */
    readonly orientation?: COrientation;
    /** The type of container, normal spacing, or span the entire width (fluid). Default to normal. */
    readonly type?: CContainerType;
    /** The content to be rendered inside the card body. */
    readonly children: React.ReactNode;
}

/** The basic container for layouts. The default container type is normal, and not to fill. */
export default function CContainer({ fill = false, orientation = "horizontal", type = "normal", children }: ICContainerProps): React.JSX.Element {
    return (
        <div className={`c-container ${type === "fluid" ? "container-fluid" : "container"} ${orientation === "horizontal" ? "d-flex" : ""} ${fill ? "h-100" : ""}`}>
            {children}
        </div>
    );
}