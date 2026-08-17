import React, { useEffect, useRef } from "react";
import Tooltip from "bootstrap/js/dist/tooltip";

export type CTooltipPlacement = "top" | "right" | "bottom" | "left";

interface ICTooltipProps {
    /** Optionally set the tooltip placement; default to top. */
    readonly placement?: CTooltipPlacement;
    /** The icon to display. */
    readonly text: string;
}

/** A tooltip component */
export default function CTooltip({ text, placement = "top", children }: React.PropsWithChildren<ICTooltipProps>): React.JSX.Element {
    const root = useRef<HTMLDivElement | null>(null);
    let tooltip: Tooltip | undefined;

    useEffect(() => {
        tooltip = new Tooltip(root.current!, { animation: false, container: "body", customClass: "pe-none" });

        return () => {
            if (tooltip) {
                tooltip.dispose();
            }
        }
    }, []);

    return (
        <div title={text} data-bs-toggle="tooltip" data-bs-placement={placement} ref={root}>
            {children}
        </div>
    );
}