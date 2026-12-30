import { createService, Singleton } from "@shrub/core";
import { IObservableValue, ObservableValue } from "@common/event-emitter";
import { IModuleEntry, IModuleStatusService } from "@common/module-loader";

import { createTree, IPlacedModule } from "../map/tree";
import { IAppModule, ModuleTone } from "../models/module";

export const IModuleService = createService<IModuleService>("devtools-module-service");

/** Defines the service holding the app's modules, as the devtools show them. */
export interface IModuleService {
    /** Every module, in the order the loader heard of them; changes each time one is first heard of, arrives, registers a service, loads or fails. */
    readonly modules: IObservableValue<ReadonlyArray<IAppModule>>;
}

/** The name of the module the others plug into, the same in every app so far. */
const shell = "workbench";

/** How many tones the theme has, `devtools--tone-0` to `-9`. */
const toneCount = 10;

/** The tone of each module but the shell: a root's own, or the next of the ten by its place among the rest, starting again after the last. */
function toTones(tree: ReadonlyArray<IPlacedModule>): ReadonlyMap<string, ModuleTone> {
    const roots = tree.filter(({ isRoot }) => isRoot);
    const rest = tree.filter(({ isRoot }) => !isRoot);
    return new Map<string, ModuleTone>([
        ...roots.map(({ name }) => [name, "root"] as const),
        ...rest.map(({ name }, index) => [name, index % toneCount] as const)
    ]);
}

/** The modules as the devtools show them, from the loader's record of them. */
function toModules(entries: ReadonlyArray<IModuleEntry>): ReadonlyArray<IAppModule> {
    const tree = createTree(entries, shell);
    const placed = new Map(tree.map(module => [module.name, module]));
    const tones = toTones(tree);
    return entries.map(({ arrivedAt, dependencies, error, lifecycleMethods, name, status }) => ({
        arrivedAt,
        dependencies,
        dependents: entries.filter(entry => entry.dependencies?.includes(name)).map(entry => entry.name),
        error,
        host: placed.get(name)?.host,
        isRoot: placed.get(name)?.isRoot ?? false,
        lifecycleMethods,
        name,
        status,
        // the tree leaves out the shell alone
        tone: tones.get(name) ?? "shell"
    }));
}

/** Holds the app's modules, worked out from the loader's record of them, and again each time it changes. */
@Singleton
export class ModuleService implements IModuleService {
    private readonly current: ObservableValue<ReadonlyArray<IAppModule>>;

    constructor(
        @IModuleStatusService private readonly moduleStatusService: IModuleStatusService) {
        this.current = new ObservableValue("modules-changed", toModules(this.moduleStatusService.entries.value));
        this.moduleStatusService.entries.onChanged(entries => this.current.set(toModules(entries)));
    }

    get modules(): IObservableValue<ReadonlyArray<IAppModule>> { return this.current; }
}
