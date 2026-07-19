import * as React from "react";

import { CCardBody } from "./card-body";
import { CCardFooter } from "./card-footer";
import { CCardHeader } from "./card-header";

interface ICCardProps {
    /** The content to be rendered inside the card. */
    readonly children?: React.ReactNode;
}

export default function CCard({ children }: ICCardProps ): React.JSX.Element {
    return (
        <div className="c-card card shadow-sm">
            {children}
        </div>
    );
}

CCard.Header = CCardHeader;
CCard.Body = CCardBody;
CCard.Footer = CCardFooter