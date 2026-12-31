import { IModuleError, ModuleLifecycleMethod, ModuleStatus } from "@common/module-loader";

/** What colours a module: one of the ten tones, `0` to `9`, or being the shell, or one of its roots. */
export type ModuleTone = number | "root" | "shell";

/** Defines one of the site's modules, as the devtools show it. */
export interface IAppModule {
    /** When it arrived, in ms since the page started; none for one yet to arrive, or that came with the page or in another's chunk. */
    readonly arrivedAt?: number;
    /** The names of the modules it needs, in the order it lists them; none while they aren't known. */
    readonly dependencies?: ReadonlyArray<string>;
    /** The names of the modules that list it among those they need, in the order the loader heard of them. */
    readonly dependents: ReadonlyArray<string>;
    /** What went wrong, once it has failed. */
    readonly error?: IModuleError;
    /** The name of the module it hangs from on the map; none for the shell. */
    readonly host?: string;
    /** Whether it is one of the shell's roots: something the shell needs, itself or through another. */
    readonly isRoot: boolean;
    /** Which of shrub's lifecycle methods it defines, in the order they run; none while they aren't known. */
    readonly lifecycleMethods?: ReadonlyArray<ModuleLifecycleMethod>;
    /** Its name. */
    readonly name: string;
    /** Where it is: loading, loaded or failed. */
    readonly status: ModuleStatus;
    /** What colours it. */
    readonly tone: ModuleTone;
}

/** What a module's status is called on the page. */
export const statusWords: Readonly<Record<ModuleStatus, string>> = { failed: "Didn't load", loaded: "Loaded", loading: "Loading…" };

/** Whether a module needs one that failed, and so failed with it. */
export function needsFailed(modules: ReadonlyArray<IAppModule>, { dependencies }: IAppModule): boolean {
    return modules.some(({ name, status }) => status === "failed" && dependencies?.includes(name));
}

/** A time since the page started, in seconds. */
export function toSeconds(time: number): string {
    return `${(time / 1000).toFixed(2)} s`;
}

/** The theme's classes for a module's colour, which is the error's once it has failed. */
export function toToneClass({ status, tone }: IAppModule): string {
    return `devtools--tone-${tone}${status === "failed" ? " devtools--failed" : ""}`;
}
