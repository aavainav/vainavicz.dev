import React from "react";
import { ModuleStatus } from "@common/module-loader";

import { Category } from "../models/category";

import { CategoryIcon } from "./category-icon";

/** Defines the mark's props. */
export interface IModuleMarkProps {
    /** The module's category, whose icon the ring goes round; a dot stands in for the site as a whole, which has none. */
    readonly category?: Category;
    /** Where the module is. */
    readonly status: ModuleStatus;
}

/** Where a module is, drawn: a ring that draws itself round its category's icon while it loads, and closes once it's here. The words beside it say the same. */
export const ModuleMark = ({ category, status }: IModuleMarkProps): React.JSX.Element => (
    <svg className={`module-mark module-mark--${status}`} aria-hidden="true" fill="none" viewBox="0 0 22 22">
        <circle className="module-mark__track" cx="11" cy="11" r="10.2" />
        {/* turned, so it starts at the bottom, as the shrub does */}
        <circle className="module-mark__ring" cx="11" cy="11" pathLength="100" r="10.2" transform="rotate(90 11 11)" />
        {category ? (
            <g className="module-mark__icon" transform="translate(5.7 5.7) scale(0.265)">
                <CategoryIcon category={category} />
            </g>
        ) : (
            <circle className="module-mark__dot" cx="11" cy="11" r="3" />
        )}
    </svg>
);
