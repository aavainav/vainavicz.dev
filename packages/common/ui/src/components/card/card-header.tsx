import * as React from "react";

interface ICCardHeaderProps {
    /** The content to be rendered inside the card header. */
    readonly children?: React.ReactNode;
}

export default function CCardHeader({ children }: ICCardHeaderProps ): React.JSX.Element {
    return (
        <div className="c-card-header card-header">
            {children}
        </div>
    );
}