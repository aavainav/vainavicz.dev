import React from "react";
import { ModuleStep } from "@common/module-loader";

import { IAppModule } from "../models/module";

/** Defines the properties of the load steps. */
export interface ILoadStepsProps {
    /** The module whose steps they are. */
    readonly module: IAppModule;
}

/** What became of a step. */
type StepOutcome = "failed" | "not-reached" | "ran" | "unused";

/** What each outcome is called on the page. */
const outcomeWords: Readonly<Record<StepOutcome, string>> = { failed: "Failed", "not-reached": "Not reached", ran: "Ran", unused: "Not used" };

/** The steps a module loads in, in order. */
const steps: ReadonlyArray<ModuleStep> = ["import", "initialize", "configureServices", "configure"];

/** How many of the steps a module is known to have got through. */
function toPassed({ error, lifecycleMethods, status }: IAppModule): number {
    if (error) {
        return steps.indexOf(error.step);
    }

    if (status === "loaded") {
        return steps.length;
    }

    // the loader doesn't record each step as it runs, so all that is known of one still loading is whether it was imported
    return lifecycleMethods ? 1 : 0;
}

/** What became of one of a module's steps. */
function toOutcome(module: IAppModule, step: ModuleStep): StepOutcome {
    const { error, lifecycleMethods } = module;
    if (error?.step === step) {
        return "failed";
    }

    if (step !== "import" && lifecycleMethods && !lifecycleMethods.includes(step)) {
        return "unused";
    }

    return steps.indexOf(step) < toPassed(module) ? "ran" : "not-reached";
}

/** The steps a module loads in, a box for each, with what became of it. */
export const LoadSteps = ({ module }: ILoadStepsProps): React.JSX.Element => (
    <ol className="devtools-load-steps" aria-label="Load steps">
        {steps.map(step => {
            const outcome = toOutcome(module, step);
            return (
                <li key={step} className={`devtools-load-steps__step devtools-load-steps__step--${outcome}`}>
                    <span className="devtools-load-steps__name">{step}</span>{" "}
                    <span className="devtools-load-steps__outcome">{outcomeWords[outcome]}</span>
                </li>
            );
        })}
    </ol>
);
