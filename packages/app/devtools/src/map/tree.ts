/** Defines a module to put on the map. */
export interface IMapModule {
    /** The names of the modules it depends on; none while they aren't known. */
    readonly dependencies?: ReadonlyArray<string>;
    /** Its name. */
    readonly name: string;
}

/** Defines where a module hangs on the map. */
export interface IPlacedModule {
    /** The name of the module it hangs from. */
    readonly host: string;
    /** Whether it hangs below the shell, as something the shell needs, rather than above, as something that plugs into it. */
    readonly isRoot: boolean;
    /** Its name. */
    readonly name: string;
}

/** What the shell needs, and what those need in turn, each with the module it hangs from: the first found to need it. */
function findRoots(modules: ReadonlyMap<string, IMapModule>, shell: string): ReadonlyMap<string, string> {
    const hosts = new Map<string, string>();
    const follow = (name: string): void => {
        for (const needed of modules.get(name)?.dependencies ?? []) {
            if (modules.has(needed) && needed !== shell && !hosts.has(needed)) {
                hosts.set(needed, name);
                follow(needed);
            }
        }
    };

    follow(shell);
    return hosts;
}

/** Every other module, each with the one it hangs from: of those it needs, the furthest from the shell. */
function findHosts(modules: ReadonlyMap<string, IMapModule>, shell: string, roots: ReadonlyMap<string, string>): ReadonlyMap<string, string> {
    const depths = new Map([[shell, 0]]);
    const hosts = new Map<string, string>();
    const place = (name: string, waiting: ReadonlyArray<string>): number => {
        const known = depths.get(name);
        if (known !== undefined) {
            return known;
        }

        // a loop: the module is already being placed, so nothing can hang from it yet
        if (waiting.includes(name)) {
            return 0;
        }

        let furthest = 0;
        let host = shell;
        for (const needed of modules.get(name)?.dependencies ?? []) {
            if (modules.has(needed) && !roots.has(needed)) {
                const depth = place(needed, [...waiting, name]);
                if (depth > furthest) {
                    furthest = depth;
                    host = needed;
                }
            }
        }

        depths.set(name, furthest + 1);
        hosts.set(name, host);
        return furthest + 1;
    };

    for (const name of modules.keys()) {
        if (!roots.has(name)) {
            place(name, []);
        }
    }

    return hosts;
}

/** Finds what each module but the shell hangs from, in the order given. One whose dependencies aren't known, or aren't on the map, hangs from the shell. */
export function createTree(modules: ReadonlyArray<IMapModule>, shell: string): ReadonlyArray<IPlacedModule> {
    const byName = new Map(modules.map(module => [module.name, module]));
    const roots = findRoots(byName, shell);
    const hosts = findHosts(byName, shell, roots);
    return modules
        .filter(({ name }) => name !== shell)
        .map(({ name }) => ({ host: roots.get(name) ?? hosts.get(name) ?? shell, isRoot: roots.has(name), name }));
}
