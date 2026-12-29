import { EventEmitterBootstrapper } from "@shrub-app/event-emitter";
import { WorkbenchBootstrapper } from "@shrub-app/workbench";

import { trials } from "./trials";

import "@shrub-app/ui/theme/_main.scss";

// a module joins the site by adding its bootstrapper here, in place of a trial
await WorkbenchBootstrapper.start({ bootstrappers: [EventEmitterBootstrapper, ...trials] });
