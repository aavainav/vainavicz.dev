import * as React from "react";

export type ContainerType = "normal" | "fluid";

interface ICContainerProps {
    /** An indicator on whether the container should fill the full height of the viewport. Default to false. */
    readonly fill?: boolean;
    /** The type of container, normal spacing, or span the entire width (fluid). Default to normal. */
    readonly type?: ContainerType;
    /** The content to be rendered inside the card body. */
    readonly children?: React.ReactNode;
}

/** The basic container for layouts. The default container type is normal, and not to fill. */
export default function CContainer({ fill = false, type = "normal", children }: ICContainerProps): React.JSX.Element {
    return (
        <div className={`c-container ${type === "fluid" ? "container-fluid" : "container"} ${fill ? "h-100" : ""}`}>
            {children}
        </div>
    );
}