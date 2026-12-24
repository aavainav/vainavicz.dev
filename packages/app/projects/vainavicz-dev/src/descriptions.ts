/** Defines what the details say about one of the site's own modules: the package it comes from, and what it does. */
export interface IModuleDescription {
    /** The package it comes from: `@areas/workspace`. */
    readonly package: string;
    /** What it does, in a sentence or two, for a visitor. */
    readonly text: string;
}

/** What the details say about each module main.tsx loads as written, by the module's name; a module written in main.tsx has none. Exactly the modules main.tsx loads (`descriptions.test.ts`). */
export const descriptions: Readonly<Record<string, IModuleDescription>> = {
    "devtools": {
        package: "@app/devtools",
        text: "The dock along the bottom of the site: the status bar, and the panel it opens, which lists the site's services and logs their events as they happen. The workbench needs it, so it loads first."
    },
    "project-atom-forms": {
        package: "@projects/atom-forms",
        text: "atom.forms, a form engine for law-enforcement paper forms such as citations and crash reports, drawn on screen to look like the paper: its preview page's main.tsx, beside the page, which runs the file as you edit it."
    },
    "project-atom-workbench": {
        package: "@projects/atom-workbench",
        text: "atom.workbench, the back-office app this site's shell is modelled on, where an agency manages its users, ticket numbers and reports and fills in atom.forms' forms: its main.tsx, which starts its workbench with every area, as this site's main.tsx starts this one."
    },
    "project-records-bot": {
        package: "@projects/records-bot",
        text: "records-bot, a demo of a bot posting what happens to a report to a chat channel, from its audit records and never a field's value: the rules it posts by, beside the channel and atom.forms' page, whose records it hears."
    },
    "project-shrub-core": {
        package: "@projects/shrub-core",
        text: "Jeremy Vainavicz's @shrub/core, the module loader and DI container this site is built on: a sample of how the site uses it, beside a flowchart of how it loads modules."
    },
    "project-vainavicz-dev": {
        package: "@projects/vainavicz-dev",
        text: "This site, a portfolio laid out as an IDE and put together from shrub modules: its own main.tsx, beside this chart of every module it loads, redrawn as you edit the file."
    },
    "react": {
        package: "@common/react",
        text: "The bridge between shrub and React: it renders the site's one React root, and gives every component shrub's services through useService."
    },
    "react-router": {
        package: "@common/react-router",
        text: "The bridge between shrub and react-router: it builds the site's one router from the routes modules add. The workbench adds one route for every path, and draws each area's route inside it."
    },
    "workbench": {
        package: "@app/workbench",
        text: "The shell every area plugs into: the header with its light and dark switch, the explorer, and the editor each page draws in, with the devtools' dock along the bottom."
    },
    "workspace": {
        package: "@areas/workspace",
        text: "The IDE every project opens in: overview.md, the tab strip, and each project's file beside what it draws, editable where the project allows."
    }
};
