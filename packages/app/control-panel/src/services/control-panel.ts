import { createService, Singleton } from "@shrub/core";
import * as zod from "zod";

export const IControlPanelService = createService<IControlPanelService>("control-panel-service");

/** Defines the site's control panel: which of the modules main.tsx lists are switched on. A real site would keep the switches on its server; this one keeps them in the visitor's browser. */
export interface IControlPanelService {
    /** The names of the modules that can be switched, in the order their bootstrappers asked: main.tsx's order. */
    readonly names: ReadonlyArray<string>;
    /** The names of the modules switched off when this page loaded. */
    readonly off: ReadonlyArray<string>;

    /** Answers `load` while the module of that name is on, else `undefined`, so its bootstrapper leaves it out; either way the module joins `names`. */
    ifOn: <T>(name: string, load: T) => T | undefined;
    /** Keeps the modules given switched off, and every other one on, for the next page load; this page keeps what it loaded. */
    publish: (off: ReadonlyArray<string>) => void;
    /** Loads the page again, so what was published loads. */
    reload: () => void;
}

/** The names of the modules switched off, as a schema to check what storage hands back. */
const offSchema = zod.array(zod.string());

/** Where the switches are kept, in local storage. */
const storageKey = "control-panel";

/** The modules switched off, as kept; none when nothing is kept, storage is switched off, or what is kept isn't a list of names. */
function readOff(): ReadonlyArray<string> {
    try {
        const kept = localStorage.getItem(storageKey);
        const result = offSchema.safeParse(kept === null ? [] : JSON.parse(kept));
        return result.success ? result.data : [];
    } catch {
        // storage switched off, or a value that isn't JSON: as good as nothing kept
        return [];
    }
}

/** Holds the control panel's switches: the modules switched off are kept in local storage, and read once as the page loads, since that is the only time a module loads. */
@Singleton
export class ControlPanelService implements IControlPanelService {
    private listed: ReadonlyArray<string> = [];
    private readonly switchedOff = readOff();

    get names(): ReadonlyArray<string> { return this.listed; }
    get off(): ReadonlyArray<string> { return this.switchedOff; }

    ifOn<T>(name: string, load: T): T | undefined {
        this.listed = this.listed.includes(name) ? this.listed : [...this.listed, name];
        return this.switchedOff.includes(name) ? undefined : load;
    }

    publish(off: ReadonlyArray<string>): void {
        try {
            // nothing switched off is the site as written, so nothing is kept
            if (off.length === 0) {
                localStorage.removeItem(storageKey);
                return;
            }

            localStorage.setItem(storageKey, JSON.stringify(off));
        } catch {
            // storage switched off or full: the next page load has everything on
        }
    }

    reload(): void {
        location.reload();
    }
}
