import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { WorkbenchBootstrapper } from "@support/workbench";
import "./index.css";
import App from "./App.tsx";

WorkbenchBootstrapper.start({ bootstrappers: [], settings: {} });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)