import React from "react";
import { ModuleStatus } from "@common/module-loader";

/** Defines the mark's props. */
export interface IModuleMarkProps {
    /** Where the module is. */
    readonly status: ModuleStatus;
}

/** Where a module is, drawn: a ring that draws itself round a dot while it loads, and closes once it's here. The words beside it say the same. */
export const ModuleMark = ({ status }: IModuleMarkProps): React.JSX.Element => (
    <svg className={`module-mark module-mark--${status}`} aria-hidden="true" fill="none" viewBox="0 0 22 22">
        <circle className="module-mark__track" cx="11" cy="11" r="9.5" />
        {/* turned, so it starts at the bottom, as the shrub does */}
        <circle className="module-mark__ring" cx="11" cy="11" pathLength="100" r="9.5" transform="rotate(90 11 11)" />
        <circle className="module-mark__dot" cx="11" cy="11" r="3" stroke="none" />
    </svg>
);
