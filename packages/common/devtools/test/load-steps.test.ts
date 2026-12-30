import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { ModuleLifecycleMethod, ModuleStatusService } from "@common/module-loader";
import { mount } from "@common/testing";

import { LoadSteps } from "../src/components/load-steps";
import { ModuleService } from "../src/services/module";

const everyMethod: ReadonlyArray<ModuleLifecycleMethod> = ["initialize", "configureServices", "configure"];

/** An app whose `reports` is still to arrive, or has arrived with the lifecycle methods given. */
function createApp(lifecycleMethods?: ReadonlyArray<ModuleLifecycleMethod>): ModuleStatusService {
    const moduleStatusService = new ModuleStatusService();
    moduleStatusService.setLoading("reports");
    if (lifecycleMethods) {
        moduleStatusService.setArrived("reports", [], 312, lifecycleMethods);
    }

    return moduleStatusService;
}

/** Draws the steps of `reports`, and answers what each box says. */
function drawSteps(moduleStatusService: ModuleStatusService): ReadonlyArray<string | null> {
    const module = new ModuleService(moduleStatusService).modules.value.find(({ name }) => name === "reports")!;
    mount(createElement(LoadSteps, { module }));
    return [...document.querySelectorAll(".devtools-load-steps__step")].map(({ textContent }) => textContent);
}

describe("LoadSteps", () => {
    it("says that no other step was reached when the import failed", () => {
        const moduleStatusService = createApp();
        moduleStatusService.setFailed("reports", "import", new Error("offline"));

        expect(drawSteps(moduleStatusService)).toEqual(["import Failed", "initialize Not reached", "configureServices Not reached", "configure Not reached"]);
    });

    it.each([
        { said: ["import Ran", "initialize Failed", "configureServices Not reached", "configure Not reached"], step: "initialize" },
        { said: ["import Ran", "initialize Ran", "configureServices Failed", "configure Not reached"], step: "configureServices" },
        { said: ["import Ran", "initialize Ran", "configureServices Ran", "configure Failed"], step: "configure" }
    ] as const)("says which steps ran before $step failed, and marks that one alone", ({ said, step }) => {
        const moduleStatusService = createApp(everyMethod);
        moduleStatusService.setFailed("reports", step, new Error("no data"));

        expect(drawSteps(moduleStatusService)).toEqual(said);
        expect([...document.querySelectorAll(".devtools-load-steps__step--failed")].map(({ textContent }) => textContent)).toEqual([`${step} Failed`]);
    });

    it("says which steps a loaded module doesn't use", () => {
        const moduleStatusService = createApp(["configure"]);
        moduleStatusService.setLoaded("reports");

        expect(drawSteps(moduleStatusService)).toEqual(["import Ran", "initialize Not used", "configureServices Not used", "configure Ran"]);
    });

    it("says that no step was reached before the module arrives", () => {
        expect(drawSteps(createApp())).toEqual(["import Not reached", "initialize Not reached", "configureServices Not reached", "configure Not reached"]);
    });

    it("says only that the import ran while an arrived module is still loading", () => {
        expect(drawSteps(createApp(["configure"]))).toEqual(["import Ran", "initialize Not used", "configureServices Not used", "configure Not reached"]);
    });
});
