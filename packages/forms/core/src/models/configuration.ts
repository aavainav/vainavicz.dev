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

export interface ILoadOptions {
    readonly configurations: ConfigurationInstanceOrConstructor[];
    readonly settings?: IConfigurationSettingsCollection;
}

export interface IConfigurationSettingsCollection {
    readonly [name: string]: IConfigurationSettings | undefined;
}

export interface IConfigurationSettings {
    readonly [key: string]: any;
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

    configureServices?: () => void;
    configure?(configurator: IConfigurationConfigurator): void | Promise<void>;
}

export class ConfigurationLoader {
    private readonly configurations: ConfigurationInstanceOrConstructor[] = [];
    private settings: IConfigurationSettingsCollection = {};
    private isLoaded?: boolean;

    static load(configurations: ConfigurationInstanceOrConstructor[]): Promise<IConfigurationCollection>
    static load(options: ILoadOptions): Promise<IConfigurationCollection>;
    static load(configurationOrOptions: ConfigurationInstanceOrConstructor[] | ILoadOptions): Promise<IConfigurationCollection> {
        const options = Array.isArray(configurationOrOptions) ? { configurations: configurationOrOptions } : configurationOrOptions;

        const loader = new ConfigurationLoader();
        
        if (options.settings) {
            loader.useSettings(options.settings);
        }

        return loader.useConfigurations(options.configurations).load();
    }

    static useConfigurations(configurations: ConfigurationInstanceOrConstructor[]): ConfigurationLoader {
        return new ConfigurationLoader().useConfigurations(configurations);
    }

    static useSettings(settings: IConfigurationSettingsCollection): ConfigurationLoader {
        return new ConfigurationLoader().useSettings(settings);
    }

    async load(): Promise<IConfigurationCollection> {
        //const configurations: IConfiguration[] = [];


        return { services: [], getInstance: <T extends IConfiguration>(ctor: ConfigurationConstructor<T>): T => {
                return new ctor();
            } 
        };
    }

    useConfigurations(configurations: ConfigurationInstanceOrConstructor[]): this {
        this.ensureNotLoaded();
        this.configurations.push(...configurations);
        return this;
    }

    useSettings(settings: IConfigurationSettingsCollection): this {
        this.ensureNotLoaded();
        this.settings = this.merge(settings, this.settings);
        return this;
    }

    private ensureNotLoaded(): void {
        if (this.isLoaded) {
            throw new Error("Configurations have already been loaded.");
        }
    }

    private merge(source: any, target: any): any {
        if (this.isObject(source) && this.isObject(target)) {
            for (const key in source) {
                if (source[key] === undefined) {
                    // do not merge if the source value is undefined
                    continue;
                }
    
                target = { 
                    ...target,
                    [key]: this.isObject(source[key]) ? this.merge(source[key], target[key] || {}) : source[key] 
                };
            }
        }
    
        return target;
    }

    private isObject(obj: any): boolean {
        return typeof obj === "object" && !Array.isArray(obj);
    }
}