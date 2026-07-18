import * as React from "react";

interface ICCardFooterProps {
    /** The content to be rendered inside the card. */
    readonly children?: React.ReactNode;
}

export default function CCardFooter({ children }: ICCardFooterProps ): React.JSX.Element {
    return (
        <div className="c-card-footer card-footer text-muted">
            {children}
        </div>
    );
}