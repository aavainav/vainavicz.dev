/** What kind of module one is: the group the front page lists it in, whose icon and colour it carries. */
export type Category = "dev-tools" | "events" | "interface" | "routing" | "startup";

/** Defines a category, as the front page draws it. */
export interface ICategory {
    /** What its modules are for, in a sentence. */
    readonly description: string;
    /** What a module's bootstrapper names it by. */
    readonly id: Category;
    /** Its name, as the page shows it. */
    readonly name: string;
}

/** Every category, in the order the front page lists them. */
export const categories: ReadonlyArray<ICategory> = [
    { description: "What people see: React support and the shared look.", id: "interface", name: "Interface" },
    { description: "Which page is open, and what its address is.", id: "routing", name: "Routing" },
    { description: "Getting modules in, and knowing where each one is.", id: "startup", name: "Startup" },
    { description: "Telling the rest of the app that something happened.", id: "events", name: "Events" },
    { description: "Seeing inside the app while it runs.", id: "dev-tools", name: "Dev tools" }
];
