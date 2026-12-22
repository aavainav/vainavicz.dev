import { act, createElement } from "react";
import { describe, expect, it } from "vitest";
import { CompileService, IProjectService, ProjectService } from "@areas/workspace";
import { ServicesContext } from "@common/react";
import { createServices, mount, waitFor } from "@common/testing";

import Preview from "../src/components/preview";
import { CompositionService, ICompositionService } from "../src/services/composition";
import { source } from "../src/source";
import { edit } from "./main";

/** Draws the preview of the file given, over a real composition service and the compile service it uses, and the workspace's projects, none registered. */
function draw(file: string): HTMLElement {
    const services = createServices(registration => {
        registration.registerInstance<ICompositionService, CompositionService>(ICompositionService, new CompositionService(new CompileService()));
        registration.registerInstance<IProjectService, ProjectService>(IProjectService, new ProjectService());
    });
    return mount(createElement(ServicesContext.Provider, { value: services }, createElement(Preview, { source: file }))).container;
}

/** Waits for the preview to have read its file; the first reading loads sucrase, so it gets longer than the usual second. */
function read(container: HTMLElement): Promise<void> {
    return waitFor(() => container.textContent !== "Reading main.tsx…", "main.tsx was never read.", 5000);
}

describe("Preview", () => {
    it("reads main.tsx, then draws a star per module it loads, saying under them what it lists and that it is styled", async () => {
        const container = draw(source);
        expect(container.textContent).toBe("Reading main.tsx…");

        await read(container);
        expect(container.querySelectorAll("[id^='vainavicz-dev-preview__star-']")).toHaveLength(8);
        expect(container.querySelector("figcaption")?.textContent).toBe("main.tsx lists 5 bootstrappers · 8 modules load · styled by @common/ui/theme/_main.scss");
    });

    it("counts one bootstrapper in the singular, and says when the site goes unstyled", async () => {
        const container = draw(edit(
            ["        AtomFormsProjectBootstrapper,\n", ""],
            ["        AtomWorkbenchProjectBootstrapper,\n", ""],
            ["        ShrubCoreProjectBootstrapper,\n", ""],
            ["        VainaviczDevProjectBootstrapper\n", ""],
            ["import \"@common/ui/theme/_main.scss\";\n", ""]
        ));

        await read(container);
        expect(container.querySelector("figcaption")?.textContent).toBe("main.tsx lists 1 bootstrapper · 4 modules load · unstyled, as it doesn't import @common/ui/theme/_main.scss");
    });

    it("says when main.tsx never starts the workbench", async () => {
        const container = draw(edit(["await WorkbenchBootstrapper.start(", "void ("]));

        await read(container);
        expect(container.textContent).toBe("main.tsx never starts the workbench, so nothing loads.");
    });

    it("says what stopped main.tsx from being read", async () => {
        const container = draw(edit(["await WorkbenchBootstrapper.start(", "throw new Error(\"no site today\");\nawait WorkbenchBootstrapper.start("]));

        await read(container);
        expect(container.querySelector(".workspace__problem")?.textContent).toBe("no site today");
    });

    it("shows the chosen star's details under the caption, and how to choose one again when it is let go or closed", async () => {
        const container = draw(source);
        const hint = "Choose a star to read what its package does.";
        const details = () => container.querySelector("#vainavicz-dev-preview__details")?.textContent;
        const click = (name: string) => act(() => container.querySelector(`#vainavicz-dev-preview__star-${name}`)!.dispatchEvent(new MouseEvent("click", { bubbles: true })));

        await read(container);
        expect(details()).toBe(hint);

        click("workspace");
        expect(container.querySelector(".constellation__details-name")?.textContent).toBe("workspace");
        expect(container.querySelector("#vainavicz-dev-preview__star-workspace .constellation__chosen")).not.toBeNull();

        click("workspace");
        expect(details()).toBe(hint);

        click("react");
        act(() => container.querySelector<HTMLButtonElement>("#vainavicz-dev-preview__close")!.click());
        expect(details()).toBe(hint);
        expect(container.querySelector(".constellation__chosen")).toBeNull();
    });
});
