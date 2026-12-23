/** The text of `vainavicz-dev/main.tsx`, the file the workspace shows for vainavicz.dev: this site's own entry, `packages/web/src/main.tsx`. */
export const source = `import { WorkbenchBootstrapper } from "@app/workbench";
import { WorkspaceBootstrapper } from "@areas/workspace";
import { AtomFormsProjectBootstrapper } from "@projects/atom-forms";
import { AtomWorkbenchProjectBootstrapper } from "@projects/atom-workbench";
import { ControlPanelProjectBootstrapper } from "@projects/control-panel";
import { RecordsBotProjectBootstrapper } from "@projects/records-bot";
import { ShrubCoreProjectBootstrapper } from "@projects/shrub-core";
import { VainaviczDevProjectBootstrapper } from "@projects/vainavicz-dev";

import "@common/ui/theme/_main.scss";

// an area or a project joins the site by adding its bootstrapper here
await WorkbenchBootstrapper.start({
    bootstrappers: [
        WorkspaceBootstrapper,
        AtomFormsProjectBootstrapper,
        AtomWorkbenchProjectBootstrapper,
        ControlPanelProjectBootstrapper,
        RecordsBotProjectBootstrapper,
        ShrubCoreProjectBootstrapper,
        VainaviczDevProjectBootstrapper
    ]
});`;
