import * as workbench from "@app/workbench";
import * as workspace from "@areas/workspace";
import * as atomForms from "@projects/atom-forms";
import * as atomWorkbench from "@projects/atom-workbench";
import * as controlPanel from "@projects/control-panel";
import * as recordsBot from "@projects/records-bot";
import * as shrubCore from "@projects/shrub-core";

import * as vainaviczDev from "./index";

/** The import that brings the site's styles, which only draw the site, so it is an empty module here. */
export const stylesheet = "@common/ui/theme/_main.scss";

/** What main.tsx can import, by the name it imports each under: the packages the site is built from, as the site has them loaded, and its stylesheet. */
export const modules: Readonly<Record<string, object>> = {
    "@app/workbench": workbench,
    "@areas/workspace": workspace,
    [stylesheet]: {},
    "@projects/atom-forms": atomForms,
    "@projects/atom-workbench": atomWorkbench,
    "@projects/control-panel": controlPanel,
    "@projects/records-bot": recordsBot,
    "@projects/shrub-core": shrubCore,
    "@projects/vainavicz-dev": vainaviczDev
};
