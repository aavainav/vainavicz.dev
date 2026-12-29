import React from "react";
import { ModuleStatus } from "@common/module-loader";
import { useObservableValue, useService } from "@common/react";

import { IModuleService, ISiteModule } from "../services/module";

import { ModuleMark } from "./module-mark";

/** Where the site as a whole is: loading while any module is, then failed if any did. */
function toStatus(modules: ReadonlyArray<ISiteModule>): ModuleStatus {
    if (modules.some(module => module.status === "loading")) {
        return "loading";
    }

    return modules.some(module => module.status === "failed") ? "failed" : "loaded";
}

/** The footer's count of the modules as they load, and of any that didn't. */
export const ModuleCount = (): React.JSX.Element => {
    const moduleService = useService<IModuleService>(IModuleService);
    const modules = useObservableValue(moduleService.modules);
    const failed = modules.filter(module => module.status === "failed").length;
    const loaded = modules.filter(module => module.status === "loaded").length;

    return (
        <span id="workbench-footer__count" className="workbench__count" role="status">
            <span className="workbench__mark"><ModuleMark status={toStatus(modules)} /></span>
            <span>
                {loaded} of {modules.length} modules loaded
                {failed > 0 && <span className="workbench__failed"> · {failed} didn't load</span>}
            </span>
        </span>
    );
};
