import { ModuleStatus } from "@common/module-loader";

/** What the page says of a module, by where it is. */
export const statusNames: Readonly<Record<ModuleStatus, string>> = { failed: "Didn't load", loaded: "Loaded", loading: "Loading" };
