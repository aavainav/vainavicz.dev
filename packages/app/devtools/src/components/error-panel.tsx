import React from "react";
import { Link } from "react-router";
import { IModuleError } from "@common/module-loader";

import { needsFailed, IAppModule } from "../models/module";

import { LoadSteps } from "./load-steps";

/** Defines the properties of the error panel. */
export interface IErrorPanelProps {
    /** What went wrong with the module. */
    readonly error: IModuleError;
    /** Whether it is on the module's own page, and so has no link there, nor the load steps, which that page shows itself. */
    readonly isOpen?: boolean;
    /** The module that failed. */
    readonly module: IAppModule;
    /** Every module of the site's, the shell included. */
    readonly modules: ReadonlyArray<IAppModule>;

    /** Called with the module's name as the pointer or the focus reaches the panel, and with nothing as it leaves. */
    onPoint: (name: string | undefined) => void;
}

/** Defines an error as the panel shows it. */
interface IErrorText {
    /** What was thrown: `TypeError: x is undefined`. */
    readonly message: string;
    /** Where it was thrown, a line for each call; empty when that isn't known. */
    readonly stack: string;
}

/** Writes names as a sentence does: `a, b and c`. */
const nameList = new Intl.ListFormat("en-GB");

/** An error's message and stack. Some browsers open the stack with the error's name and message, which is then the message, and isn't said again in the stack. */
function toErrorText({ message, stack = "" }: IModuleError): IErrorText {
    const start = stack.indexOf(message);
    const end = /^\w+: $/.test(stack.slice(0, Math.max(start, 0))) ? start + message.length : 0;
    return { message: stack.slice(0, end) || message, stack: stack.slice(end).replace(/^\s+/gm, "") };
}

/** The modules that need the one given, themselves or through another, in the order listed. */
function toNeeding(modules: ReadonlyArray<IAppModule>, { dependents }: IAppModule): ReadonlyArray<IAppModule> {
    const byName = new Map(modules.map(module => [module.name, module]));
    const found = new Set(dependents);

    // the loop goes on to each name added on the way, so it follows them all, and a loop of modules ends
    for (const name of found) {
        byName.get(name)?.dependents.forEach(dependent => found.add(dependent));
    }

    return modules.filter(({ name }) => found.has(name));
}

/** What a module's failure did to those that need it. */
function toEffect(modules: ReadonlyArray<IAppModule>, module: IAppModule): string {
    const needing = toNeeding(modules, module);
    if (needing.length === 0) {
        return needsFailed(modules, module) ? "No other module needs it." : "No other module needs it, so everything else carried on.";
    }

    // one that needs it may not have failed yet, or may have loaded before it did
    const failed = needing.filter(({ status }) => status === "failed");
    const names = nameList.format((failed.length > 0 ? failed : needing).map(({ name }) => name));
    if (failed.length === 0) {
        return `${names} ${needing.length === 1 ? "needs" : "need"} it.`;
    }

    return failed.length === 1 ? `${names} needs it, so it failed too.` : `${names} need it, so they failed too.`;
}

/** What went wrong with a module: the step it failed in, what was thrown and where, and which modules failed with it, with its load steps and a link to its page, unless that is the page it is on. */
export const ErrorPanel = ({ error, isOpen = false, module, modules, onPoint }: IErrorPanelProps): React.JSX.Element => {
    const { message, stack } = toErrorText(error);

    return (
        <section
            id={`devtools-error__module-${module.name}`}
            className="devtools-error-panel"
            onBlur={() => onPoint(undefined)}
            onFocus={() => onPoint(module.name)}
            onPointerEnter={() => onPoint(module.name)}
            onPointerLeave={() => onPoint(undefined)}
        >
            <h2 className="devtools-error-panel__title">{module.name} failed in {error.step}</h2>
            <p className="devtools-error-panel__message">{message}</p>
            {stack && <pre className="devtools-error-panel__stack">{stack}</pre>}
            {!isOpen && <LoadSteps module={module} />}
            <div className="devtools-error-panel__foot">
                <span className="devtools-error-panel__effect">{toEffect(modules, module)}</span>
                {!isOpen && <Link className="devtools-error-panel__open" preventScrollReset aria-label={`Open module ${module.name}`} to={`/devtools/${module.name}`}>Open module →</Link>}
            </div>
        </section>
    );
};
