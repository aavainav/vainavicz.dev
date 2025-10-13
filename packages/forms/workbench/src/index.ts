import { WorkbenchBootstrapper } from "./bootstrapper";

export { default as FWorkbench } from "./components/workbench";

WorkbenchBootstrapper.start({}).catch((error) => {
    console.error("Failed to start the workbench bootstrapper:", error);
});