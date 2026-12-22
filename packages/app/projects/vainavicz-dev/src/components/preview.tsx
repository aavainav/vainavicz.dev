import React, { useEffect, useState } from "react";
import { IProjectPreviewProps } from "@areas/workspace";
import { useService } from "@common/react";

import { stylesheet } from "../modules";
import { IComposition, ICompositionService } from "../services/composition";
import Constellation from "./constellation";
import ModuleDetails from "./module-details";

/** A count of things, in the singular for one. */
function toCount(count: number, singular: string, plural: string): string {
    return `${count} ${count === 1 ? singular : plural}`;
}

/** The line under the chart: what main.tsx lists, what loads, and whether it is styled. */
function toCaption({ isStyled, modules }: IComposition): string {
    const listed = toCount(modules.filter(module => module.isListed).length, "bootstrapper", "bootstrappers");
    const loaded = toCount(modules.length, "module loads", "modules load");
    return `main.tsx lists ${listed} · ${loaded} · ${isStyled ? `styled by ${stylesheet}` : `unstyled, as it doesn't import ${stylesheet}`}`;
}

/** What vainavicz.dev draws beside its file: a constellation of the modules main.tsx loads, read from the file as the visitor has it. */
export default function Preview({ source }: IProjectPreviewProps): React.JSX.Element {
    const compositionService = useService<ICompositionService>(ICompositionService);
    const [composition, setComposition] = useState<IComposition>();
    const [problem, setProblem] = useState<string>();
    // the chosen star, by its module's name, so it stays chosen as the file changes while its module still loads
    const [chosen, setChosen] = useState<string>();

    // read the file afresh whenever it changes; a reading that ends after a newer one began is dropped
    useEffect(() => {
        let isCurrent = true;
        compositionService.compose(source).then(
            next => {
                if (isCurrent) {
                    setComposition(next);
                    setProblem(undefined);
                }
            },
            (error: unknown) => {
                if (isCurrent) {
                    setProblem(error instanceof Error ? error.message : String(error));
                }
            }
        );

        return () => {
            isCurrent = false;
        };
    }, [compositionService, source]);

    if (problem) {
        return <p id="vainavicz-dev-preview" className="workspace__problem" role="status">{problem}</p>;
    }

    if (!composition) {
        return <p id="vainavicz-dev-preview" className="workspace__hint">Reading main.tsx…</p>;
    }

    if (!composition.isStarted) {
        return <p id="vainavicz-dev-preview" className="workspace__hint">main.tsx never starts the workbench, so nothing loads.</p>;
    }

    const module = composition.modules.find(each => each.name === chosen);
    return (
        <div id="vainavicz-dev-preview" className="constellation">
            <figure className="constellation__figure">
                <Constellation chosen={module?.name} composition={composition} onChoose={setChosen} />
                <figcaption className="constellation__caption">{toCaption(composition)}</figcaption>
            </figure>
            <ModuleDetails module={module} modules={composition.modules} onClose={() => setChosen(undefined)} />
        </div>
    );
}
