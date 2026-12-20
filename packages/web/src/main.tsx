import { IReactConfiguration, ReactModule } from "@common/react";
import { ModuleLoader } from "@shrub/core";

// a placeholder until the workbench lands: proves the shrub loader boots the react module
await ModuleLoader.load({
    modules: [{
        name: "web",
        dependencies: [ReactModule],
        configure: ({ config }) => config.get<IReactConfiguration>(IReactConfiguration).render(<p>vainavicz.dev</p>)
    }]
});
