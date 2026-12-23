import { afterEach, describe, expect, it, vi } from "vitest";

import { EventEmitter } from "@common/event-emitter";

import { EventService } from "../src/services";

describe("EventService", () => {
    afterEach(() => vi.useRealTimers());

    it("logs nothing until an event it listens to is raised", () => {
        const eventService = new EventService();
        eventService.listen<string>("test-service", new EventEmitter<string>("test-changed").event, value => value);

        expect(eventService.entries).toEqual([]);
    });

    it("logs an event as it is raised: when, what it carried in words, which it is, its name and its service's key", async () => {
        vi.useFakeTimers({ now: 2000 });
        const eventService = new EventService();
        const changed = new EventEmitter<number>("test-changed");
        eventService.listen<number>("test-service", changed.event, count => `${count} things`);

        await changed.emit(3);

        expect(eventService.entries).toEqual([{ at: 2000, detail: "3 things", id: 1, name: "test-changed", service: "test-service" }]);
    });

    it("logs the events of every service it listens to, oldest first", async () => {
        const eventService = new EventService();
        const tabsChanged = new EventEmitter<string[]>("tabs-changed");
        const themeChanged = new EventEmitter<string>("theme-changed");
        eventService.listen<string>("theme-service", themeChanged.event, theme => theme);
        eventService.listen<string[]>("tab-service", tabsChanged.event, ids => ids.join(", "));

        await themeChanged.emit("dark");
        await tabsChanged.emit(["atom-forms", "records-bot"]);
        await themeChanged.emit("light");

        expect(eventService.entries.map(entry => [entry.service, entry.name, entry.detail])).toEqual([
            ["theme-service", "theme-changed", "dark"],
            ["tab-service", "tabs-changed", "atom-forms, records-bot"],
            ["theme-service", "theme-changed", "light"]
        ]);
    });

    it("raises each event as it logs it", async () => {
        const eventService = new EventService();
        const changed = new EventEmitter<string>("test-changed");
        const logged = vi.fn();
        eventService.listen<string>("test-service", changed.event, value => value);
        eventService.onLogged(logged);

        await changed.emit("first");
        await changed.emit("second");

        expect(logged.mock.calls.map(([entry]) => entry.detail)).toEqual(["first", "second"]);
    });

    it("keeps the last 200 events, the oldest going as one more is logged, each keeping its number", async () => {
        const eventService = new EventService();
        const changed = new EventEmitter<number>("test-changed");
        eventService.listen<number>("test-service", changed.event, count => `${count}`);

        for (let count = 1; count <= 201; count++) {
            await changed.emit(count);
        }

        expect(eventService.entries).toHaveLength(200);
        expect([eventService.entries[0].detail, eventService.entries[0].id]).toEqual(["2", 2]);
        expect([eventService.entries[199].detail, eventService.entries[199].id]).toEqual(["201", 201]);
    });

    it("logs an event it can't put in words as not described, and stops none of the event's other listeners", async () => {
        const eventService = new EventService();
        const changed = new EventEmitter<string>("test-changed");
        const heard = vi.fn();
        eventService.listen<string>("test-service", changed.event, () => { throw new Error("can't describe"); });
        changed.event(heard);

        await changed.emit("dark");

        expect(eventService.entries.map(entry => entry.detail)).toEqual(["(not described)"]);
        expect(heard).toHaveBeenCalledWith("dark");
    });
});
