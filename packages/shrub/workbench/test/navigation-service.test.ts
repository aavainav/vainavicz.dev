import { afterEach, describe, expect, it, vi } from "vitest";
import { waitFor } from "@common/testing";

import { NavigationService } from "../src/services/navigation";

import { createRouter } from "./create-router";

describe("NavigationService", () => {
    afterEach(() => history.replaceState(null, "", "/"));

    it("knows where the site starts, opened by no link", () => {
        history.replaceState(null, "", "/module/first");
        const navigationService = new NavigationService(createRouter());

        expect(navigationService.path).toBe("/module/first");
        expect(navigationService.module).toBe("first");
        expect(navigationService.isFollowed).toBe(false);
    });

    it("raises the address of each page as it opens, once each", async () => {
        const routerService = createRouter();
        const navigationService = new NavigationService(routerService);
        const navigated = vi.fn();
        navigationService.onNavigated(navigated);

        await routerService.router.navigate("/module/first");
        await routerService.router.navigate("/module/second");
        await routerService.router.navigate("/elsewhere");

        expect(navigated.mock.calls).toEqual([["/module/first"], ["/module/second"], ["/elsewhere"]]);
    });

    it("has a module on a module's page alone", async () => {
        const routerService = createRouter();
        const navigationService = new NavigationService(routerService);

        await routerService.router.navigate("/module/first");
        expect(navigationService.module).toBe("first");

        await routerService.router.navigate("/elsewhere");
        expect(navigationService.module).toBeUndefined();
    });

    it("tells a page a link opened from one the visitor went back to", async () => {
        const routerService = createRouter();
        const navigationService = new NavigationService(routerService);

        await routerService.router.navigate("/module/first");
        await routerService.router.navigate("/module/second");
        expect(navigationService.isFollowed).toBe(true);

        void routerService.router.navigate(-1);
        await waitFor(() => navigationService.module === "first");
        expect(navigationService.isFollowed).toBe(false);
    });
});
