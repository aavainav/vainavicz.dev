import React from "react";

import { WorkflowStep } from "./workflow-step";

/** What @shrub/core draws beside its file: a flowchart of how ModuleLoader.load runs the sample's modules, and who wrote shrub. */
export default function Preview(): React.JSX.Element {
    return (
        <figure id="shrub-core-preview" className="workflow">
            <svg className="workflow__chart" viewBox="0 0 640 760" role="img" aria-label="How ModuleLoader.load runs the sample's modules: it orders them dependencies first, runs initialize and then configureServices on every module, then configures each in turn; a module that awaits next() lets the modules after it configure first.">
                <defs>
                    <marker id="shrub-core-arrow" viewBox="0 0 10 10" refX={9} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
                        <path className="workflow__arrowhead" d="M0 0 L10 5 L0 10 z" />
                    </marker>
                </defs>

                {/* the call */}
                <rect className="workflow__shape workflow__shape--terminal" x={44} y={12} width={360} height={40} rx={20} />
                <text className="workflow__title" x={224} y={36}>ModuleLoader.load([ShrubCoreProjectModule])</text>
                <path className="workflow__link" d="M224 52 V80" markerEnd="url(#shrub-core-arrow)" />

                {/* the first two steps run on every module, in order, before the third begins */}
                <WorkflowStep note="workbench, workspace, project-shrub-core" title="discover: dependencies first" y={80} />
                <WorkflowStep note="the workspace offers IWorkspaceConfiguration" number={1} title="initialize, every module" y={168} />
                <WorkflowStep note="the workspace registers IProjectService" number={2} title="configureServices, every module" y={256} />
                <WorkflowStep note="workbench, then workspace, then project-shrub-core" number={3} title="configure the next module" y={344} />

                {/* a module awaiting next() lets the modules after it configure first */}
                <polygon className="workflow__shape workflow__shape--decision" points="224,432 344,482 224,532 104,482" />
                <text className="workflow__title" x={224} y={486}>awaits next()?</text>
                <path className="workflow__link" d="M344 482 H432" markerEnd="url(#shrub-core-arrow)" />
                <text className="workflow__label" x={378} y={474}>yes</text>
                <rect className="workflow__shape" x={432} y={436} width={192} height={92} />
                <text className="workflow__note" x={528} y={458}>
                    <tspan className="workflow__title" x={528}>next() runs the rest,</tspan>
                    <tspan className="workflow__title" x={528} dy={16}>then it carries on</tspan>
                    <tspan x={528} dy={20}>the workspace waits while</tspan>
                    <tspan x={528} dy={16}>the project registers</tspan>
                </text>
                <path className="workflow__link" d="M528 528 V620 H344" markerEnd="url(#shrub-core-arrow)" />
                <path className="workflow__link" d="M224 532 V570" markerEnd="url(#shrub-core-arrow)" />
                <text className="workflow__label" x={234} y={555}>no</text>

                {/* round again until every module has configured */}
                <polygon className="workflow__shape workflow__shape--decision" points="224,570 344,620 224,670 104,620" />
                <text className="workflow__title" x={224} y={624}>modules left?</text>
                <path className="workflow__link" d="M104 620 H20 V374 H44" markerEnd="url(#shrub-core-arrow)" />
                <text className="workflow__label" x={56} y={612}>yes</text>
                <path className="workflow__link" d="M224 670 V708" markerEnd="url(#shrub-core-arrow)" />
                <text className="workflow__label" x={234} y={693}>no</text>

                {/* what it answers */}
                <rect className="workflow__shape workflow__shape--terminal" x={44} y={708} width={360} height={40} rx={20} />
                <text className="workflow__title" x={224} y={732}>loaded: IModuleCollection.services</text>
            </svg>
            <figcaption className="workflow__credit">
                @shrub/core is written by Jeremy Vainavicz, under the MIT license: <a href="https://github.com/jjvainav/shrub" rel="noreferrer" target="_blank">github.com/jjvainav/shrub</a>
            </figcaption>
        </figure>
    );
}
