import * as React from "react";

interface ICIconProps {
    /** The icon to display. */
    readonly icon: string;
}

/** An icon component */
export default function CIcon({ icon }: ICIconProps): React.JSX.Element {
    return (
        <i className={`bi bi-${icon}`}></i>
    );
}