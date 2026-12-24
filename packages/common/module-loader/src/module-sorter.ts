import { IModule, ModuleConstructor } from "@shrub/core";

/** Defines a module put in order: the module, and the names of the modules it needs. */
export interface ISortedModule {
    /** The module. */
    readonly module: IModule;
    /** The names of the modules it needs, in the order it lists them. */
    readonly needs: ReadonlyArray<string>;
}

/** Puts modules in the order the loader loads them, as shrub's walk does: each after the modules it needs; a class made once, so a class reached again is the same module; and a module whose name is put already left where it is. What shrub refuses (a loop, an object that isn't a module, two instances of one class) it refuses in shrub's words. A dependency is a module or its class: an import is a bootstrapper's alone. vainavicz.dev's chart puts its modules in order with it too, so the chart shows what the loader does. */
export class ModuleSorter {
    /** Every module made or given, by class. */
    private instances: ReadonlyMap<unknown, IModule> = new Map();
    /** The modules put so far, in order. */
    private sorted: ReadonlyArray<ISortedModule> = [];

    get modules(): ReadonlyArray<ISortedModule> { return this.sorted; }

    /** Puts a module, after every module it needs not put yet, and answers its name. `name`, for a bootstrapper's module, is the name the bootstrapper gives it, which the module must have. */
    add(dependency: unknown, name?: string): string {
        const module = this.toModule(dependency);
        if (name !== undefined && module.name !== name) {
            throw new Error(`The bootstrapper of ${name} imports a module named ${module.name}.`);
        }

        return this.visit(module, new Set());
    }

    /** The module a dependency names: a class, made once, or a module itself. */
    private toModule(dependency: unknown): IModule {
        if (typeof dependency === "function") {
            const known = this.instances.get(dependency);
            if (known) {
                return known;
            }

            const module = new (dependency as ModuleConstructor)();
            this.instances = new Map([...this.instances, [dependency, module]]);
            return module;
        }

        if (typeof dependency === "object" && dependency !== null) {
            const module = dependency as IModule;
            if (module.name === undefined) {
                throw new Error(`Object (${dependency.constructor.name}) is not a module.`);
            }

            // a module written as an object literal has no class of its own to be known by
            if (dependency.constructor !== Object) {
                const known = this.instances.get(dependency.constructor);
                if (known !== undefined && known !== module) {
                    throw new Error(`Duplicate module instances ${module.name}.`);
                }

                this.instances = new Map([...this.instances, [dependency.constructor, module]]);
            }

            return module;
        }

        throw new Error(`Invalid dependency type (${typeof dependency}).`);
    }

    /** Puts a module after the modules it needs and answers its name; one whose name is put already stays where it is, and one that leads back to itself is refused. */
    private visit(module: IModule, ancestors: ReadonlySet<string>): string {
        if (this.sorted.some(each => each.module.name === module.name)) {
            return module.name;
        }

        if (ancestors.has(module.name)) {
            throw new Error(`Circular dependency has been detected with module ${module.name}`);
        }

        const needs = (module.dependencies ?? []).map(dependency => this.visit(this.toModule(dependency), new Set([...ancestors, module.name])));
        this.sorted = [...this.sorted, { module, needs }];
        return module.name;
    }
}
