import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { WorkbenchBootstrapper } from "@support/workbench";

import "@core/ui/theme/scss/_app.scss";
import App from "./App.tsx";

WorkbenchBootstrapper.start({ bootstrappers: [], settings: {} });

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <App />
    </StrictMode>,
)