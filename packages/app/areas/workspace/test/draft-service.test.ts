import { afterEach, describe, expect, it } from "vitest";

import { StorageService } from "@app/workbench";

import { DraftService } from "../src/services";

/** A draft service over the session's real storage. */
function createDraftService(): DraftService {
    return new DraftService(new StorageService());
}

describe("DraftService", () => {
    afterEach(() => {
        sessionStorage.clear();
    });

    it("answers nothing for a file never edited, and the edit once it is kept", () => {
        const draftService = createDraftService();
        expect(draftService.get("forms")).toBeUndefined();

        draftService.set("forms", "await setup();");

        expect(draftService.get("forms")).toBe("await setup();");
    });

    it("forgets an edit removed, and keeps the others", () => {
        const draftService = createDraftService();
        draftService.set("forms", "await setup();");
        draftService.set("workbench", "start();");

        draftService.remove("forms");

        expect(draftService.get("forms")).toBeUndefined();
        expect(draftService.get("workbench")).toBe("start();");
    });

    it("keeps the edits for the session, so the next page load starts with them", () => {
        createDraftService().set("forms", "await setup();");

        expect(createDraftService().get("forms")).toBe("await setup();");
    });

    it("passes over a kept value that isn't edits by project", () => {
        const storageService = new StorageService();
        storageService.set("session", "drafts", { forms: 1 });
        expect(createDraftService().get("forms")).toBeUndefined();

        storageService.set("session", "drafts", "await setup();");
        expect(createDraftService().get("forms")).toBeUndefined();
    });
});
