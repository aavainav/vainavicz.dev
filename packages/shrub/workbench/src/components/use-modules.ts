import { useEffect, useState } from "react";
import { useService } from "@common/react";

import { IModuleService, ISiteModule } from "../services/module";

/** Every module on the site, followed as each one loads or fails. */
export function useModules(): ISiteModule[] {
    const moduleService = useService<IModuleService>(IModuleService);
    const [modules, setModules] = useState(() => moduleService.getModules());

    useEffect(() => {
        const listener = moduleService.onChanged(setModules);
        // a module can load or fail between the first draw and now: catch up with it
        setModules(moduleService.getModules());
        return () => listener.remove();
    }, [moduleService]);

    return modules;
}
