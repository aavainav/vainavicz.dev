import { useEffect, useState } from "react";
import { useService } from "@common/react";

import { IShrubBranch, IShrubService } from "../services/shrub";

/** Every branch of the shrub, followed as its module loads, as it reaches its tip and as it is pointed at. */
export function useBranches(): IShrubBranch[] {
    const shrubService = useService<IShrubService>(IShrubService);
    const [branches, setBranches] = useState(() => shrubService.getBranches());

    useEffect(() => {
        const listener = shrubService.onChanged(setBranches);
        // a module can load or fail between the first draw and now: catch up with it
        setBranches(shrubService.getBranches());
        return () => listener.remove();
    }, [shrubService]);

    return branches;
}
