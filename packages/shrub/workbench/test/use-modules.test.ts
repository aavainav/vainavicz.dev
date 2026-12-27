import { createElement, useEffect, Fragment } from "react";
import { describe, expect, it } from "vitest";
import { ModuleStatusService } from "@common/module-loader";
import { ServicesContext } from "@common/react";
import { createServices, renderHook } from "@common/testing";

import { useModules } from "../src/components/use-modules";
import { IModuleService, ModuleService } from "../src/services/module";

/** Defines the change `ChangeFirst` makes. */
interface IChangeFirstProps {
    /** Makes the change, as its effect runs. */
    change: () => void;
}

/** Drawn just before the hook, it makes a change as its effect runs: after the hook's first draw, and before the hook listens. */
const ChangeFirst = ({ change }: IChangeFirstProps): null => {
    useEffect(() => change(), [change]);
    return null;
};

describe("useModules", () => {
    it("catches up with a module that loaded after the first draw, before it listened", () => {
        const moduleStatusService = new ModuleStatusService();
        moduleStatusService.setLoading("first");
        const services = createServices(registration => registration.registerInstance<IModuleService, ModuleService>(IModuleService, new ModuleService(moduleStatusService)));

        const change = (): void => moduleStatusService.setLoaded("first");
        const { result } = renderHook(useModules, probe => createElement(ServicesContext.Provider, { value: services }, createElement(Fragment, undefined, createElement(ChangeFirst, { change }), probe)));

        expect(result.current).toEqual([{ name: "first", status: "loaded" }]);
    });
});
