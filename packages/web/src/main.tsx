import { WorkbenchBootstrapper } from "@app/workbench";
import { WorkspaceBootstrapper } from "@areas/workspace";
import { AtomFormsProjectBootstrapper } from "@projects/atom-forms";
import { AtomWorkbenchProjectBootstrapper } from "@projects/atom-workbench";
import { VainaviczDevProjectBootstrapper } from "@projects/vainavicz-dev";

import "@common/ui/theme/_main.scss";

// an area or a project joins the site by adding its bootstrapper here
await WorkbenchBootstrapper.start({
    bootstrappers: [
        WorkspaceBootstrapper,
        AtomFormsProjectBootstrapper,
        AtomWorkbenchProjectBootstrapper,
        VainaviczDevProjectBootstrapper
    ]
});
