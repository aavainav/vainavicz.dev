import { Category, ISiteModuleBootstrapper, IWorkbenchConfiguration, WorkbenchModule } from "@shrub-app/workbench";

import { TrialDemo } from "./trial-demo";

/** The code of a trial's page: what a module calls to have one. */
function toSample(name: string): string {
    return `config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration)
    .registerPage("${name}", { demo, description, sample });`;
}

/** A module that does nothing but arrive after the time given, with a page that says so, or fail then, as a slow chunk or a broken one would. */
function createTrial(name: string, category: Category, milliseconds: number, isBroken = false): ISiteModuleBootstrapper {
    return {
        category,
        name,
        load: async () => {
            await new Promise(resolve => setTimeout(resolve, milliseconds));
            if (isBroken) {
                throw new Error("This trial module always fails.");
            }

            return {
                name,
                dependencies: [WorkbenchModule],
                configure: ({ config }) => config.get<IWorkbenchConfiguration>(IWorkbenchConfiguration).registerPage(name, {
                    demo: TrialDemo,
                    description: `A trial module: it stands in for a real one, and does nothing but arrive ${milliseconds / 1000}s after the site starts.`,
                    sample: toSample(name)
                })
            };
        }
    };
}

/** The trial modules, one or more to a category, to watch the site load with until it has a module of its own; this file goes once it does. */
export const trials = [
    createTrial("quick", "interface", 1000),
    createTrial("steady", "interface", 2000),
    createTrial("broken", "routing", 3000, true),
    createTrial("slow", "startup", 6000),
    createTrial("early", "events", 500),
    createTrial("late", "dev-tools", 4500)
];
