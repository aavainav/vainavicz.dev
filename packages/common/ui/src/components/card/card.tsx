import * as React from "react";

import { CCardBody } from "./card-body";
import { CCardFooter } from "./card-footer";
import { CCardHeader } from "./card-header";

type MarginPosition = "top" | "right" | "bottom" | "left" | "x" | "y" | "all";
type MarginSize = "0" | "1" | "2" | "3" | "4" | "5" | "auto";
type ShadowSize = "sm" | "md" | "lg";

interface ICCardProps {
    /** An optional indicator of which position to set a margin. If left empty, it will default to bootstrap settings. */
    readonly marginPosition?: MarginPosition;
    /** An optional indicator of which size margin for the position. If left empty, it will default to bootstrap settings. */
    readonly marginSize?: MarginSize;
    /** An indicator to use a drop shadow for the card component. Default to true. */
    readonly shadow?: boolean;
    /** A property to indicate which size of drop shadow to use. If shadow flag is false then this will have no affect. */
    readonly shadowSize?: ShadowSize;
    /** The content to be rendered inside the card. */
    readonly children?: React.ReactNode;
}

export default function CCard({ marginPosition = "bottom", marginSize = "2", shadow = true, shadowSize = "sm", children }: ICCardProps ): React.JSX.Element {
    const getMarginClass = (position?: MarginPosition, size?: MarginSize): string => {
        if (!position || !size) return "";

        const positions: Record<string, string> = {
            top: "t",
            right: "e",
            bottom: "b",
            left: "s",
            x: "x",
            y: "y",
            all: "" // Bootstrap uses 'm-1' for all sides
        }

        return `m${positions[position]}-${size}`;
    };
    
    const getShadowClass = (shadow: boolean, shadowSize: ShadowSize): string | undefined => {
        if (!shadow) return undefined;

        const sizes: Record<string, string> = {
            sm: "sm",
            md: "md",
            lg: "lg"
        };

        return `shadow-${sizes[shadowSize]}`;
    };

    return (
        <div className={`c-card card ${getShadowClass(shadow, shadowSize)} ${getMarginClass(marginPosition, marginSize)}`}>
            {children}
        </div>
    );
}

CCard.Header = CCardHeader;
CCard.Body = CCardBody;
CCard.Footer = CCardFooter