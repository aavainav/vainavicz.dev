import { WorkbenchBootstrapper } from "@app/workbench";
import { WorkspaceBootstrapper } from "@areas/workspace";
import { FormsProjectBootstrapper } from "@projects/forms";

import "@common/ui/theme/_main.scss";

// an area or a project joins the site by adding its bootstrapper here
await WorkbenchBootstrapper.start({ bootstrappers: [WorkspaceBootstrapper, FormsProjectBootstrapper] });
