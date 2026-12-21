/** The text of `atom-forms/main.tsx`, the file the workspace shows for atom.forms: a host setting up the report editor and drawing a report. */
export const source = `import { createRoot } from "react-dom/client";
import { DemoCitation } from "@forms/demo-citation";
import { ReportEditor, setupReportEditor } from "@forms/report-editor";

import { createDemoDataManager } from "./demo-data";

// the forms the report editor can open, loaded once
const setup = await setupReportEditor({ forms: [DemoCitation] });

// the report: which form, where its data lives, and who is writing it
createRoot(document.getElementById("root")!).render(
    <ReportEditor
        dataManager={createDemoDataManager()}
        identity={{ name: "Demo Citation" }}
        role="author"
        setup={setup}
    />
);`;
