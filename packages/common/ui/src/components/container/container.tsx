import * as React from "react";
import { buildClasses } from "../../utils/class-names";

export type CContainerType = "normal" | "fluid";
export type COrientation = "horizontal" | "vertical";

interface ICContainerProps {
    /** An optional unique identifier for the container. */
    readonly id?: string;
    /** An indicator on whether the container should fill the full height of the viewport. Default to false. */
    readonly fill?: boolean;
    /** An indicator on whether the container has gutters (spacing) or not. Default to true. */
    // TODO: add props for changing gutter sizes?
    readonly gutters?: boolean;
    /** The direction in which the child elements are displayed. */
    readonly orientation?: COrientation;
    /** The type of container, normal spacing, or span the entire width (fluid). Default to normal. */
    readonly type?: CContainerType;
    /** The content to be rendered inside the card body. */
    readonly children: React.ReactNode;
}

/** The basic container for layouts. The default container type is normal, and not to fill. */
export default function CContainer({ 
    id,
    fill = false, 
    gutters = true,
    orientation = "horizontal", 
    type = "normal", 
    children 
}: ICContainerProps): React.JSX.Element {
    return (
        <div id={id} className={buildClasses(
            "c-container", 
            type === "fluid" ? "container-fluid" : "container",
            orientation === "horizontal" ? "d-flex" : "",
            !gutters ? "g-0" : "",
            fill ? "h-100" : ""
        )}>
            {children}
        </div>
    );
}