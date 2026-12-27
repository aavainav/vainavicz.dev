import { IModuleBootstrapper } from "@common/module-loader";

/** A module that does nothing but arrive after the time given, or fail then, as a slow chunk or a broken one would. */
function createTrial(name: string, milliseconds: number, isBroken = false): IModuleBootstrapper {
    return {
        name,
        load: async () => {
            await new Promise(resolve => setTimeout(resolve, milliseconds));
            if (isBroken) {
                throw new Error("This trial module always fails.");
            }

            return { name };
        }
    };
}

/** The trial modules, to watch the site load with until it has a module of its own; this file goes once it does. */
export const trials = [
    createTrial("slow", 6000),
    createTrial("quick", 1000),
    createTrial("broken", 3000, true)
];
