import * as React from "react";
import { buildClasses } from "../../utils/class-names";

export type CIconSize = "sm" | "md" | "lg";

interface ICIconProps {
    /** The icon to display. */
    readonly icon: string;
    /** Sets and optional size for the icon; default to 'md'. */
    readonly size?: CIconSize;
}

/** An icon component */
export default function CIcon({ icon, size = "md" }: ICIconProps): React.JSX.Element {
    return (
        <i
            className={
                buildClasses(
                    "bi",
                    `bi-${icon}`,
                    size === "sm" ? "fs-6" : "",
                    size === "md" ? "fs-4" : "",
                    size === "lg" ? "fs-2" : ""
                )
            }
        />
    );
}