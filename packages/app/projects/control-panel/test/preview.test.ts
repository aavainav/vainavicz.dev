import { act, createElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { IControlPanelService, ControlPanelService } from "@app/control-panel";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import Preview from "../src/components/preview";

/** Defines a drawn panel: where it drew, and the control panel it drew. */
interface IDrawnPanel {
    /** The element the panel drew in. */
    readonly container: HTMLElement;
    /** The control panel it drew, its publish watched and its reload watched rather than run. */
    readonly controlPanel: ControlPanelService;
}

/** The modules the site's bootstrappers ask about, in main.tsx's order. */
const names = ["project-atom-forms", "project-atom-workbench", "project-shrub-core", "project-vainavicz-dev"];

/** Draws the panel over a real control panel whose page loaded with the modules given switched off, asked about every module that can be switched, as the bootstrappers ask. */
function draw(...off: string[]): IDrawnPanel {
    localStorage.setItem("control-panel", JSON.stringify(off));
    const controlPanel = new ControlPanelService();
    names.forEach(name => controlPanel.ifOn(name, name));
    vi.spyOn(controlPanel, "publish");
    vi.spyOn(controlPanel, "reload").mockImplementation(() => undefined);
    const services = createServices(registration => registration.registerInstance<IControlPanelService, ControlPanelService>(IControlPanelService, controlPanel));
    const { container } = mount(createElement(ServicesContext.Provider, { value: services }, createElement(Preview)));
    return { container, controlPanel };
}

/** Clicks the button of the id given. */
function click(container: HTMLElement, id: string): void {
    act(() => container.querySelector<HTMLButtonElement>(`#${id}`)!.click());
}

/** The switch of the module named. */
function findSwitch(container: HTMLElement, name: string): HTMLButtonElement {
    return container.querySelector<HTMLButtonElement>(`#control-panel-preview__switch-${name}`)!;
}

/** What the bar says. */
function readStatus(container: HTMLElement): string | null | undefined {
    return container.querySelector("#control-panel-preview__status")?.textContent;
}

describe("Preview", () => {
    afterEach(() => localStorage.clear());

    it("draws a switch for each module the bootstrappers ask about, in their order, each on and loaded while nothing is switched off", () => {
        const { container } = draw();

        const rows = [...container.querySelectorAll(".control-panel__list")[0].querySelectorAll(".control-panel__row")];
        expect(rows.map(row => [row.querySelector(".control-panel__name")?.textContent, row.querySelector(".control-panel__state")?.textContent])).toEqual(names.map(name => [name, "Loaded"]));
        expect(names.map(name => findSwitch(container, name).getAttribute("aria-checked"))).toEqual(["true", "true", "true", "true"]);
        expect(readStatus(container)).toBe("As loaded");
        expect(container.querySelector<HTMLButtonElement>("#control-panel-preview__reset")!.disabled).toBe(true);
        expect(container.querySelector<HTMLButtonElement>("#control-panel-preview__publish")!.disabled).toBe(true);
    });

    it("draws the workbench, the workspace and the panel itself always on, their switches unpressable", () => {
        const { container } = draw();

        for (const name of ["workbench", "workspace", "project-control-panel"]) {
            expect(findSwitch(container, name).getAttribute("aria-checked")).toBe("true");
            expect(findSwitch(container, name).disabled).toBe(true);
        }
    });

    it("draws a module this page loaded switched off as off and not loaded", () => {
        const { container } = draw("project-shrub-core");

        expect(findSwitch(container, "project-shrub-core").getAttribute("aria-checked")).toBe("false");
        expect(findSwitch(container, "project-shrub-core").closest(".control-panel__row")?.querySelector(".control-panel__state")?.textContent).toBe("Not loaded");
        expect(readStatus(container)).toBe("As loaded");
    });

    it("counts the switches flipped since the page loaded, back to As loaded when they are flipped back", () => {
        const { container } = draw();

        click(container, "control-panel-preview__switch-project-atom-workbench");
        expect(readStatus(container)).toBe("1 change");
        click(container, "control-panel-preview__switch-project-atom-forms");
        expect(readStatus(container)).toBe("2 changes");

        click(container, "control-panel-preview__switch-project-atom-forms");
        click(container, "control-panel-preview__switch-project-atom-workbench");
        expect(readStatus(container)).toBe("As loaded");
    });

    it("publishes the modules switched off, in main.tsx's order, for the next page load, then reloads", () => {
        const { container, controlPanel } = draw();

        click(container, "control-panel-preview__switch-project-vainavicz-dev");
        click(container, "control-panel-preview__switch-project-atom-forms");
        click(container, "control-panel-preview__publish");

        expect(controlPanel.publish).toHaveBeenCalledWith(["project-atom-forms", "project-vainavicz-dev"]);
        expect(controlPanel.reload).toHaveBeenCalledOnce();
        expect(new ControlPanelService().off).toEqual(["project-atom-forms", "project-vainavicz-dev"]);
    });

    it("puts every switch back on with Reset, a change to publish when the page loaded with one off", () => {
        const { container, controlPanel } = draw("project-shrub-core");

        click(container, "control-panel-preview__reset");
        expect(findSwitch(container, "project-shrub-core").getAttribute("aria-checked")).toBe("true");
        expect(readStatus(container)).toBe("1 change");

        click(container, "control-panel-preview__publish");
        expect(controlPanel.publish).toHaveBeenCalledWith([]);
    });
});
