import * as React from "react";
import { buildClasses } from "../../utils/class-names";

export type CContainerBackgroundColor = "primary" | 
    "secondary" | 
    "success" | 
    "info" | 
    "warning" | 
    "danger" | 
    "light" | 
    "dark" |
    "white" |
    "transparent";
export type CContainerType = "normal" | "fluid";
export type COrientation = "horizontal" | "vertical" | "none";

interface ICContainerProps {
    /** An optional unique identifier for the container. */
    readonly id?: string;
    // An optional background color for the container. Default to transparent.
    readonly backgroundColor?: CContainerBackgroundColor;
    // An optional indicator to make the background rounded. Default to true.
    readonly backgroundRounded?: boolean;
    /** An indicator on whether the container should fill the full height of the viewport. Default to false. */
    readonly fill?: boolean;
    /** An indicator on whether the container has gutters (spacing) or not. Default to true. */
    // TODO: add props for changing gutter sizes?
    readonly gutters?: boolean;
    /** The direction in which the child elements are displayed. */
    readonly orientation?: COrientation;
    /**
     * An optional padding size for the container. The format for the array is [0, 0, 0, 0]
     * Where the order is [top, right, bottom, left].
    */
    readonly padding?: Array<number>;
    /** The type of container, normal spacing, or span the entire width (fluid). Default to normal. */
    readonly type?: CContainerType;
    /** The content to be rendered inside the card body. */
    readonly children: React.ReactNode;
}

/** The basic container for layouts. The default container type is normal, and not to fill. */
export default function CContainer({ 
    id,
    backgroundColor = "transparent",
    backgroundRounded = true,
    fill = false, 
    gutters = true,
    orientation = "horizontal",
    padding,
    type = "normal", 
    children 
}: ICContainerProps): React.JSX.Element {
    const getPaddingClassName = (padding: Array<number> | undefined): string | undefined => {
        if (!padding) {
            return;
        }

        const sides = ["t", "e", "b", "s"] as const;
    
        return padding
            .map((value, index) => value !== 0 ? `p${sides[index]}-${value}` : null)
            .filter((cls): cls is string => cls !== null)
            .join(" ");
    };

    return (
        <div id={id} className={buildClasses(
            "c-container", 
            type === "fluid" ? "container-fluid" : "container",
            orientation === "horizontal" ? "d-flex" : "",
            `bg-${backgroundColor}`,
            backgroundRounded ? "rounded": "",
            getPaddingClassName(padding),
            !gutters ? "g-0" : "",
            fill ? "h-100" : ""
        )}>
            {children}
        </div>
    );
}