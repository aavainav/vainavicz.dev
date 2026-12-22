import React, { Fragment } from "react";
import { Link } from "react-router";
import { IProject, IProjectService } from "@areas/workspace";
import { useService } from "@common/react";

import { descriptions } from "../descriptions";
import { IComposedModule } from "../services/composition";

/** Defines the details' props. */
export interface IModuleDetailsProps {
    /** The module whose star is chosen; none until the visitor chooses one. */
    readonly module?: IComposedModule;
    /** Every module main.tsx loads, to find what needs the chosen one. */
    readonly modules: ReadonlyArray<IComposedModule>;

    /** Called when the visitor closes the details. */
    onClose: () => void;
}

/** Defines a line of the details: what it is about, and what it says. */
interface IFact {
    /** What it is about: `Needs`. */
    readonly term: string;
    /** What it says: a name, a count, or a link. */
    readonly value: React.ReactNode;
}

/** How a project's module is named: `project-` and the project's id. */
const projectPrefix = "project-";

/** What the details say about a module main.tsx writes itself, which none of the site's packages describes. */
const written = "Written in main.tsx, not one of the site's packages.";

/** What needs a module, in words: the one module's name, else a count, in projects when each is one. */
function toNeededBy(neededBy: ReadonlyArray<IComposedModule>): string {
    if (neededBy.length === 1) {
        return neededBy[0].name;
    }

    return `${neededBy.length} ${neededBy.every(each => each.name.startsWith(projectPrefix)) ? "projects" : "modules"}`;
}

/** The lines under a module's description: what it needs, always; the bootstrapper main.tsx lists it by, what needs it, and the page it opens, when there are any. */
function toFacts(module: IComposedModule, modules: ReadonlyArray<IComposedModule>, project: IProject | undefined): IFact[] {
    const neededBy = modules.filter(each => each.dependencies.includes(module.name));
    return [
        ...(module.isListed ? [{ term: "Listed as", value: module.listedAs ?? "a bootstrapper written in main.tsx" }] : []),
        { term: "Needs", value: module.dependencies.length > 0 ? module.dependencies.join(", ") : "nothing" },
        ...(neededBy.length > 0 ? [{ term: "Needed by", value: toNeededBy(neededBy) }] : []),
        ...(project ? [{ term: "Opens", value: <Link to={`/project/${project.id}`}>{project.title}</Link> }] : [])
    ];
}

/** What the chosen star's package does, under the chart's caption: its name and package, a description, and the facts; until one is chosen, how to choose one. Both are the one section, which React keeps, so a screen reader hears each choice in its live region. */
export default function ModuleDetails({ module, modules, onClose }: IModuleDetailsProps): React.JSX.Element {
    const projectService = useService<IProjectService>(IProjectService);
    if (!module) {
        return (
            <section id="vainavicz-dev-preview__details" className="constellation__details" aria-live="polite">
                <p className="constellation__hint">Choose a star to read what its package does.</p>
            </section>
        );
    }

    const description = descriptions[module.name];
    const project = module.name.startsWith(projectPrefix) ? projectService.getProject(module.name.slice(projectPrefix.length)) : undefined;
    return (
        <section id="vainavicz-dev-preview__details" className="constellation__details" aria-live="polite">
            <div className="constellation__details-head">
                <span className="constellation__details-name">{module.name}</span>
                {description && <span className="constellation__details-package">{description.package}</span>}
                <button id="vainavicz-dev-preview__close" className="constellation__details-close" aria-label="Close" type="button" onClick={onClose}>×</button>
            </div>
            <p className="constellation__details-text">{description?.text ?? written}</p>
            <dl className="constellation__facts">
                {toFacts(module, modules, project).map(fact => (
                    <Fragment key={fact.term}>
                        <dt className="constellation__fact-term">{fact.term}</dt>
                        <dd className="constellation__fact-value">{fact.value}</dd>
                    </Fragment>
                ))}
            </dl>
        </section>
    );
}
