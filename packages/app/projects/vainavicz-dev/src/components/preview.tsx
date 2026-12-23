import React, { useEffect, useState } from "react";
import { IProjectPreviewProps } from "@areas/workspace";
import { useService } from "@common/react";

import { stylesheet } from "../modules";
import { IComposition, ICompositionService } from "../services/composition";
import { source as written } from "../source";
import { Constellation } from "./constellation";
import { ModuleDetails } from "./module-details";

/** Defines a reading of the file: what it puts together, and the file as it was read. */
interface IReading {
    /** What the file puts together. */
    readonly composition: IComposition;
    /** The file as the visitor had it when it was read. */
    readonly source: string;
}

/** How long typing pauses before an edit is read, in milliseconds: long enough not to read, and fail on, every half-typed word; shorter than a preview page's 600, as a reading takes no page load. */
const pause = 300;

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

/** What the bar says the preview shows: an error, an edit on its way, the visitor's edit, or the file as written. */
function toStatus(source: string, shown: IReading | undefined, problem: string | undefined): string {
    if (problem !== undefined) {
        return "Error";
    }

    if (shown?.source !== source) {
        return "Updating…";
    }

    return source === written ? "As written" : "Your edit";
}

/** What vainavicz.dev draws beside its file: under a bar saying what it shows, a constellation of the modules main.tsx loads, read from the file as the visitor has it; an edit that fails keeps the last good chart, and says why. */
export default function Preview({ source }: IProjectPreviewProps): React.JSX.Element {
    const compositionService = useService<ICompositionService>(ICompositionService);
    // the last good reading, and what stopped the latest one
    const [shown, setShown] = useState<IReading>();
    const [problem, setProblem] = useState<string>();
    // the chosen star, by its module's name, so it stays chosen as the file changes while its module still loads
    const [chosen, setChosen] = useState<string>();

    // an edit is read once typing pauses, the file as written at once; a reading that ends after a newer one began is dropped
    useEffect(() => {
        let isCurrent = true;
        const timer = setTimeout(() => {
            compositionService.compose(source).then(
                composition => {
                    if (isCurrent) {
                        setShown({ composition, source });
                        setProblem(undefined);
                    }
                },
                (error: unknown) => {
                    if (isCurrent) {
                        setProblem(error instanceof Error ? error.message : String(error));
                    }
                }
            );
        }, source === written ? 0 : pause);

        return () => {
            isCurrent = false;
            clearTimeout(timer);
        };
    }, [compositionService, source]);

    const module = shown?.composition.modules.find(each => each.name === chosen);
    return (
        <div id="vainavicz-dev-preview" className="workspace__sandbox">
            <div className="workspace__bar">
                <span>Preview</span>
                <span id="vainavicz-dev-preview__status">{toStatus(source, shown, problem)}</span>
            </div>
            {/* a live region, so a screen reader hears what went wrong once typing pauses */}
            <p id="vainavicz-dev-preview__problem" className="workspace__problem" role="status">{problem}</p>
            {!shown && !problem && <p className="workspace__hint">Reading main.tsx…</p>}
            {shown && !shown.composition.isStarted && <p className="workspace__hint">main.tsx never starts the workbench, so nothing loads.</p>}
            {shown?.composition.isStarted && (
                <div className="constellation">
                    <figure className="constellation__figure">
                        <Constellation chosen={module?.name} composition={shown.composition} onChoose={setChosen} />
                        <figcaption className="constellation__caption">{toCaption(shown.composition)}</figcaption>
                    </figure>
                    <ModuleDetails module={module} modules={shown.composition.modules} onClose={() => setChosen(undefined)} />
                </div>
            )}
        </div>
    );
}
