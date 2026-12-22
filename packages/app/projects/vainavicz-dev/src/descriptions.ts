/** Defines what the details say about one of the site's own modules: the package it comes from, and what it does. */
export interface IModuleDescription {
    /** The package it comes from: `@areas/workspace`. */
    readonly package: string;
    /** What it does, in a sentence or two, for a visitor. */
    readonly text: string;
}

/** What the details say about each module main.tsx loads as written, by the module's name; a module written in main.tsx has none. Exactly the modules main.tsx loads (`descriptions.test.ts`). */
export const descriptions: Readonly<Record<string, IModuleDescription>> = {
    "project-atom-forms": {
        package: "@projects/atom-forms",
        text: "atom.forms as a project: its main.tsx beside atom.forms' own preview page, which runs the file as you edit it."
    },
    "project-atom-workbench": {
        package: "@projects/atom-workbench",
        text: "atom.workbench as a project: its main.tsx, which starts its workbench with every area, as this site's main.tsx starts this one."
    },
    "project-shrub-core": {
        package: "@projects/shrub-core",
        text: "Jeremy Vainavicz's @shrub/core, the module loader and DI container this site is built on: a sample of how the site uses it, beside a flowchart of how it loads modules."
    },
    "project-vainavicz-dev": {
        package: "@projects/vainavicz-dev",
        text: "This site as a project: its own main.tsx, beside this chart of every module it loads."
    },
    "react": {
        package: "@common/react",
        text: "Makes the one React root the site renders into, and gives every component shrub's services through useService."
    },
    "react-router": {
        package: "@common/react-router",
        text: "Collects the routes every module adds, and builds the site's one router from them."
    },
    "workbench": {
        package: "@app/workbench",
        text: "The shell every area plugs into: the header with its light and dark switch, the explorer, the editor each page draws in, and the status bar along the bottom."
    },
    "workspace": {
        package: "@areas/workspace",
        text: "The IDE every project opens in: overview.md, the tab strip, and each project's file beside what it draws, editable where the project allows."
    }
};
