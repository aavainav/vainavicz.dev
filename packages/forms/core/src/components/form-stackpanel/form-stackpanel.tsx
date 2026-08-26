import React from "react";
import { buildClasses } from "@common/ui/dist/utils/class-names";

export type StackPanelDirection = "vertical" | "horizontal";

interface IFFormStackPanelProps {
    readonly direction?: StackPanelDirection;
}

export default function FFormStackPanel({ direction = "vertical", children }: React.PropsWithChildren<IFFormStackPanelProps>): React.JSX.Element {
    return <div className={buildClasses("d-flex", direction === "horizontal" ? "flex-row" : "flex-column")}>{children}</div>;
}
