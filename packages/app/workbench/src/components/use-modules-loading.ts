import { useEffect, useState } from "react";
import { IModuleStatusService } from "@common/module-loader";
import { useService } from "@common/react";

/** Whether any module is still loading, as the loader records them. */
function isLoading(moduleStatusService: IModuleStatusService): boolean {
    return moduleStatusService.entries.some(entry => entry.status === "loading");
}

/** Whether any of the site's modules is still loading, followed as each loads or fails: what the skeleton is drawn on. */
export function useModulesLoading(): boolean {
    const moduleStatusService = useService<IModuleStatusService>(IModuleStatusService);
    const [loading, setLoading] = useState(() => isLoading(moduleStatusService));

    useEffect(() => {
        // the event carries the one module that changed, so read them all again
        const listener = moduleStatusService.onChanged(() => setLoading(isLoading(moduleStatusService)));
        // a module can load or fail between the first draw and now: catch up with it
        setLoading(isLoading(moduleStatusService));
        return () => listener.remove();
    }, [moduleStatusService]);

    return loading;
}
