import { afterEach, describe, expect, it, vi } from "vitest";
import * as zod from "zod";

import { StorageService } from "../src/services";

describe("StorageService", () => {
    afterEach(() => {
        localStorage.clear();
        sessionStorage.clear();
    });

    it("keeps a value as JSON and reads it back through its schema", () => {
        const storageService = new StorageService();

        storageService.set("local", "choices", { theme: "dark" });

        expect(storageService.get("local", "choices", zod.object({ theme: zod.string() }))).toEqual({ theme: "dark" });
        expect(localStorage.getItem("choices")).toBe("{\"theme\":\"dark\"}");
    });

    it("keeps local and session values apart", () => {
        const storageService = new StorageService();

        storageService.set("session", "theme", "dark");

        expect(storageService.get("session", "theme", zod.string())).toBe("dark");
        expect(storageService.get("local", "theme", zod.string())).toBeUndefined();
    });

    it("removes a value", () => {
        const storageService = new StorageService();
        storageService.set("local", "theme", "dark");

        storageService.remove("local", "theme");

        expect(storageService.get("local", "theme", zod.string())).toBeUndefined();
    });

    it("reads a value that fails its schema as nothing kept", () => {
        const storageService = new StorageService();
        storageService.set("local", "theme", "dark");

        expect(storageService.get("local", "theme", zod.number())).toBeUndefined();
    });

    it("reads a value that isn't JSON as nothing kept", () => {
        localStorage.setItem("theme", "dark");

        expect(new StorageService().get("local", "theme", zod.string())).toBeUndefined();
    });

    it("reads nothing and ignores writes when storage is switched off", () => {
        vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("The operation is insecure."); });
        vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("The operation is insecure."); });
        const storageService = new StorageService();

        expect(() => storageService.set("local", "theme", "dark")).not.toThrow();
        expect(storageService.get("local", "theme", zod.string())).toBeUndefined();
    });
});
