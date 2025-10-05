export type ConfigurationConstructor<T extends IConfiguration = IConfiguration> = { new(): T };
export type ConfigurationInstanceOrConstructor = IConfiguration | ConfigurationConstructor;
export type ConfigurationDependency = ConfigurationInstanceOrConstructor | (() => Promise<ConfigurationInstanceOrConstructor>);

type ConfigurationInitializer<T> = {
    readonly register: (callback: (configurator: IConfigurationConfigurator) => T) => void;
};

export interface IConfigurationType<T> {
    readonly key: symbol;
}

export interface IConfigurationConfigurator {
    readonly config: IConfiguration;
    readonly next: () => Promise<void>;
}


export interface IConfigurationInitializer {
    config<T>(type: IConfigurationType<T>): ConfigurationInitializer<T>;
}

export function createConfig<T>(): IConfigurationType<T> {
    return { key: Symbol() };
}

export interface IConfigurationCollection {
    readonly services: string[];
    getInstance<T extends IConfiguration>(ctor: ConfigurationConstructor<T>): T;
}

export interface IConfiguration {
    readonly name: string;
    readonly dependencies?: ConfigurationDependency[];

    initialize?: (init: IConfigurationInitializer) => void;
    // TODO: implement service configuration
    configureServices?: () => void;
}

export class ConfigurationLoader {
    static configurations: IConfiguration[] = [];

    static load(configurator: IConfiguration): Promise<IConfigurationCollection> {
        const loader = new ConfigurationLoader();
        return loader.load();
    }

    async load(): Promise<IConfigurationCollection> {
        const configurations: IConfiguration[] = [];

        for (const config of ConfigurationLoader.configurations) {
            const dependencies = config.dependencies || [];
            for (const dependency of dependencies) {
                new (<ConfigurationConstructor<IConfiguration>>dependency)();
            }
        }

        return { services: [], getInstance: <T extends IConfiguration>(ctor: ConfigurationConstructor<T>): T => {
                return new ctor();
            } 
        };
    }
}