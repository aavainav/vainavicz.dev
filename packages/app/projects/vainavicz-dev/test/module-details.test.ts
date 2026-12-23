import { act, createElement } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { IProjectService, ProjectService } from "@areas/workspace";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { ModuleDetails } from "../src/components/module-details";
import { descriptions } from "../src/descriptions";
import { IComposedModule } from "../src/services/composition";
import { asWritten } from "./main";

/** A module main.tsx writes itself, as a visitor might: listed, and needing the workspace. */
const tools: IComposedModule = { dependencies: ["workspace"], isListed: true, name: "project-tools" };

/** The module main.tsx loads as written under the name given. */
function moduleOf(name: string): IComposedModule {
    return asWritten.find(module => module.name === name)!;
}

/** Draws the details of the module given among the modules given, with atom.forms the workspace's one project. */
function draw(module: IComposedModule | undefined, modules: IComposedModule[] = asWritten, onClose: () => void = () => undefined): HTMLElement {
    const projectService = new ProjectService();
    projectService.registerProject({ file: { name: "atom-forms/main.tsx", source: "" }, id: "atom-forms", kind: "lib", note: "", order: 1, preview: async () => ({ default: () => null }), title: "atom.forms" });
    const services = createServices(registration => {
        registration.registerInstance<IProjectService, ProjectService>(IProjectService, projectService);
    });
    return mount(createElement(ServicesContext.Provider, { value: services }, createElement(MemoryRouter, null, createElement(ModuleDetails, { module, modules, onClose })))).container;
}

/** Each fact the details list, as its term and what it says. */
function readFacts(container: HTMLElement): (string | null | undefined)[][] {
    return [...container.querySelectorAll("dt")].map(term => [term.textContent, term.nextElementSibling?.textContent]);
}

describe("ModuleDetails", () => {
    it("says how to choose a star until one is chosen, in a live region", () => {
        const details = draw(undefined).querySelector("#vainavicz-dev-preview__details");
        expect(details?.textContent).toBe("Choose a star to read what its package does.");
        expect(details?.getAttribute("aria-live")).toBe("polite");
    });

    it("names the workspace, its package and what it does, the bootstrapper main.tsx lists it by, what it needs, and how many projects need it", () => {
        const container = draw(moduleOf("workspace"));

        expect(container.querySelector(".constellation__details-name")?.textContent).toBe("workspace");
        expect(container.querySelector(".constellation__details-package")?.textContent).toBe("@areas/workspace");
        expect(container.querySelector(".constellation__details-text")?.textContent).toBe(descriptions["workspace"].text);
        expect(readFacts(container)).toEqual([["Listed as", "WorkspaceBootstrapper"], ["Needs", "workbench"], ["Needed by", "6 projects"]]);
    });

    it("says react needs nothing and names the one module that needs it, with no bootstrapper, as main.tsx doesn't list it", () => {
        expect(readFacts(draw(moduleOf("react")))).toEqual([["Needs", "nothing"], ["Needed by", "workbench"]]);
    });

    it("links a project's module to the page it opens", () => {
        const container = draw(moduleOf("project-atom-forms"));

        expect(readFacts(container)).toEqual([["Listed as", "AtomFormsProjectBootstrapper"], ["Needs", "workspace"], ["Opens", "atom.forms"]]);
        expect(container.querySelector(".constellation__fact-value a")?.getAttribute("href")).toBe("/project/atom-forms");
    });

    it("says a module written in main.tsx is none of the site's packages, with no page to open", () => {
        const container = draw(tools, [...asWritten, tools]);

        expect(container.querySelector(".constellation__details-package")).toBeNull();
        expect(container.querySelector(".constellation__details-text")?.textContent).toBe("Written in main.tsx, not one of the site's packages.");
        expect(readFacts(container)).toEqual([["Listed as", "a bootstrapper written in main.tsx"], ["Needs", "workspace"]]);
    });

    it("closes when its × is pressed", () => {
        const onClose = vi.fn<() => void>();
        const close = draw(moduleOf("workspace"), asWritten, onClose).querySelector<HTMLButtonElement>("#vainavicz-dev-preview__close")!;

        act(() => close.click());
        expect(close.getAttribute("aria-label")).toBe("Close");
        expect(onClose).toHaveBeenCalledOnce();
    });
});
