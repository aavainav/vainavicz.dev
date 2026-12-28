import React from "react";

import { categories } from "../models/category";
import { statusNames } from "../models/status";
import { IShrubBranch } from "../services/shrub";
import { useBranches } from "./use-branches";

/** Defines what the panel says of a module, or of the site as a whole. */
interface IDetails {
    /** The id of its category, whose colour it takes; none for the site. */
    readonly category?: string;
    /** Its category's name. */
    readonly categoryName?: string;
    /** Its name. */
    readonly name: string;
    /** Where it is. */
    readonly status: string;
}

/** A module's details. */
function toModuleDetails({ category, name, status }: IShrubBranch): IDetails {
    return {
        category,
        categoryName: categories.find(each => each.id === category)?.name,
        name,
        status: statusNames[status]
    };
}

/** The site's details: every module's together. */
function toSiteDetails(branches: ReadonlyArray<IShrubBranch>): IDetails {
    const loaded = branches.filter(branch => branch.status === "loaded").length;
    return {
        categoryName: "All",
        name: "Workbench",
        status: `${loaded} of ${branches.length} loaded`
    };
}

/** The panel under the shrub: the details of the module pointed at, by its star or its row, or of the site as a whole while none is. */
export const Details = (): React.JSX.Element => {
    const branches = useBranches();
    const pointedAt = branches.find(branch => branch.isPointedAt);
    const { category, categoryName, name, status } = pointedAt ? toModuleDetails(pointedAt) : toSiteDetails(branches);

    return (
        <section id="workbench-details" className={`details${category ? ` category--${category}` : ""}`} aria-label="Details">
            <p id="workbench-details__name" className="details__name">{name}</p>
            <dl className="details__list">
                <div>
                    <dt className="details__term">Status</dt>
                    <dd id="workbench-details__status" className="details__value">{status}</dd>
                </div>
                <div>
                    <dt className="details__term">Category</dt>
                    <dd id="workbench-details__category" className="details__value details__value--category">{categoryName}</dd>
                </div>
            </dl>
        </section>
    );
};
