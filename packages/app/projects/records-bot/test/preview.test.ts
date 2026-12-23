import { act, createElement } from "react";
import { IServiceCollection } from "@shrub/core";
import { afterEach, describe, expect, it } from "vitest";
import { IThemeService, StorageService, ThemeService } from "@app/workbench";
import { ICompileService, IRecordService, CompileService, RecordService } from "@areas/workspace";
import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import Preview from "../src/components/preview";
import { IRecordsBotService, RecordsBotService } from "../src/services/records-bot";
import { createTransition, issuedAt } from "./records";

/** Defines the site a preview is drawn in: its services, and the record service its bot listens to. */
interface ISite {
    /** What the preview page's records reach the site through. */
    readonly recordService: RecordService;
    /** The services the preview is drawn over. */
    readonly services: IServiceCollection;
}

/** The site, in dark: a real bot listening to a real record service, and what atom.forms' frame needs. */
function createSite(): ISite {
    const recordService = new RecordService();
    const storageService = new StorageService();
    const themeService = new ThemeService(storageService);
    themeService.setTheme("dark");
    const services = createServices(registration => {
        registration.registerInstance<ICompileService, CompileService>(ICompileService, new CompileService());
        registration.registerInstance<IRecordService, RecordService>(IRecordService, recordService);
        registration.registerInstance<IRecordsBotService, RecordsBotService>(IRecordsBotService, new RecordsBotService(recordService, storageService));
        registration.registerInstance<IThemeService, ThemeService>(IThemeService, themeService);
    });

    return { recordService, services };
}

/** Draws the preview over the services given. */
function draw(services: IServiceCollection): HTMLElement {
    return mount(createElement(ServicesContext.Provider, { value: services }, createElement(Preview))).container;
}

/** The messages in the channel: each one's author, the time it gives a machine, and what it says. */
function readMessages(container: HTMLElement): string[][] {
    return [...container.querySelectorAll(".records-bot__message")].map(message => [
        message.querySelector(".records-bot__author")?.textContent ?? "",
        message.querySelector("time")?.getAttribute("datetime") ?? "",
        message.querySelector(".records-bot__text")?.textContent ?? ""
    ]);
}

/** The text of the element of the id given. */
function readText(container: HTMLElement, id: string): string | null | undefined {
    return container.querySelector(`#${id}`)?.textContent;
}

describe("Preview", () => {
    afterEach(() => {
        localStorage.clear();
        sessionStorage.clear();
        delete document.documentElement.dataset.theme;
    });

    it("draws the channel with nothing posted, over atom.forms' page framed as built in the site's theme", () => {
        const container = draw(createSite().services);

        expect(readMessages(container)).toEqual([]);
        expect(readText(container, "records-bot-preview__tally")).toBe("Heard 0 · posted 0 · repeated 0 · passed over 0");
        expect(readText(container, "records-bot-preview__hint")).toBe("Nothing posted yet.");
        expect(container.querySelector("#records-bot-preview__payload")).toBeNull();

        const frames = [...container.querySelectorAll<HTMLIFrameElement>(".workspace__frame")];
        expect(frames.map(frame => [frame.getAttribute("src"), frame.title])).toEqual([["/previews/atom-forms/index.html?theme=dark", "atom.forms preview"]]);
    });

    it("posts the transitions the framed page sends as the bot hears them, with what a real bot would send", () => {
        const container = draw(createSite().services);
        const frame = container.querySelector<HTMLIFrameElement>(".workspace__frame")!;

        act(() => {
            window.dispatchEvent(new MessageEvent("message", { data: { records: [createTransition(), { id: "record-2", kind: "field-changed" }], type: "audit" }, source: frame.contentWindow }));
        });

        expect(readMessages(container)).toEqual([["records-bot", new Date(issuedAt).toISOString(), "Demo Citation DC-2026-0001 issued by Sergeant Rivera"]]);
        expect(readText(container, "records-bot-preview__tally")).toBe("Heard 2 · posted 1 · repeated 0 · passed over 1");
        expect(container.querySelector("#records-bot-preview__payload code")?.textContent).toBe("{\"text\":\"Demo Citation DC-2026-0001 issued by Sergeant Rivera\"}");
        expect(container.querySelector("#records-bot-preview__hint")).toBeNull();
    });

    it("draws what the bot posted before it was drawn at once, and what it posts after, oldest first", () => {
        const { recordService, services } = createSite();
        recordService.receive([createTransition()]);

        const container = draw(services);
        act(() => recordService.receive([createTransition({ form: { name: "Demo Crash Report", reportNumber: "2600001" }, id: "record-2", title: "Submit for review", transition: "submit" })]));

        expect(readMessages(container).map(([, , text]) => text)).toEqual(["Demo Citation DC-2026-0001 issued by Sergeant Rivera", "Demo Crash Report 2600001 submitted for review by Sergeant Rivera"]);
        expect(container.querySelector("#records-bot-preview__payload code")?.textContent).toBe("{\"text\":\"Demo Crash Report 2600001 submitted for review by Sergeant Rivera\"}");
    });
});
