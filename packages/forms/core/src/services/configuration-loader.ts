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

type ConfigurationEntry = {
    readonly callback: (configurator: IConfigurationConfigurator) => any;
    readonly configuration: IConfiguration;
};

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

export class ConfigurationLoadError extends Error {
    constructor(message: string) {
        super(message);
        Object.setPrototypeOf(this, ConfigurationLoadError.prototype);
    }
}

export interface IConfiguration {
    readonly name: string;
    readonly dependencies?: ConfigurationDependency[];

    initialize?: (init: IConfigurationInitializer) => void;
    configureServices?: () => void;
    configure?(configurator: IConfigurationConfigurator): void | Promise<void>;
    dispose?(): void | Promise<void>;
}

// TODO: Finish implementing service collection and settings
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
        this.ensureNotLoaded();
        this.isLoaded = true;

        // get all configurations and sort by dependencies
        const loadedConfigurations = await this.expandAndSortConfigurations();

        // initialize discovered configurations
        //const loader = this;
        const configs = new Map<symbol, ConfigurationEntry>();
        loadedConfigurations.forEach(configuration => {
            if (configuration.initialize) {
                configuration.initialize({
                    config: type => ({ 
                        register: callback => configs.set(type.key, { callback, configuration })
                    })
                });
            } 
        });

        // configure the configuration services
        /* for (const configuration of loadedConfigurations) {
            if (configuration.configureServices) {
                configuration.configureServices(this.services);
            }
        } */

        //this.services.freeze();

        // lastly, configure the configurations
        const iterator = loadedConfigurations[Symbol.iterator]();
        const next = async () => {
            for (const configuration of iterator) {
                await configure(configuration);
            }
        };
        //const self = this;
        const configure = (configuration: IConfiguration) => configuration.configure && configuration.configure({
            //services: this.services,
            //settings: this.getSettingsForConfiguration(configuration),
/*             get options() {
                return {
                    get: (options: IOptions<any>) => self.services.getOptions(options)
                };
            }, */
            get config() {
                return {
                    name: "configurator", // Provide a default name or dynamically assign it
                    get: <T>(type: IConfigurationType<T>): T => {
                        const item = configs.get(type.key);

                        if (!item) {
                            throw new Error(`Config ${type.key.toString()} not found`);
                        }

                        return item.callback({
                            ...this,
                            // need to grab the module's settings that is being configured
                            //settings: loader.getSettingsForConfiguration(item.configuration)
                        });
                    }
                };
            },
            next
        });

        // invoke the iterator to start configuring the modules
        return next().then(() => ({
            services: null as any, //this.services.getServiceNames(),
            dispose: async () => {
                await Promise.all(loadedConfigurations.map(configuration => Promise.resolve(configuration.dispose && configuration.dispose())));
            },
            getInstance: <T extends IConfiguration>(ctor: ConfigurationConstructor<T>) => {
                const result = loadedConfigurations.find(configuration => configuration instanceof ctor);
                if (!result) {
                    throw new Error("Module instance not found");
                }
        
                return <T>result;
            }
        }));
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

    private async expandAndSortConfigurations(): Promise<IConfiguration[]> {
        const instances = new Map<Function, IConfiguration>();
        const sorted: IConfiguration[] = [];
        const visited: { [name: string]: boolean } = {};

        const getInstance = async (dependency: ConfigurationDependency): Promise<IConfiguration> => {
            if (typeof dependency === "function") {
                let instance = instances.get(<any>dependency);
                if (!instance) {
                    try {
                        instance = new (<ConfigurationConstructor<IConfiguration>>dependency)();
                        if (instance.constructor === dependency) {
                            // save the instance if the dependency is a constructor
                            instances.set(<any>dependency, instance);
                        }
                    }
                    catch {
                        // the dependency is a non-constructable function so invoke and assume the return will be a promise and use Promise.resolve to resolve it
                        const instanceOrCtor = await Promise.resolve<ConfigurationInstanceOrConstructor>((<Function>dependency)());
                        instance = await getInstance(instanceOrCtor);
                    }
                }
        
                // resolve incase the dependency is a function that returned a promise
                return <IConfiguration>instance;
            }

            if (typeof dependency === "object") {
                if (!this.isConfiguration(dependency)) {
                    throw new ConfigurationLoadError(`Object (${(<object>dependency).constructor.name}) is not a configuration.`);
                }

                const ctor = <ConfigurationConstructor<IConfiguration>>dependency.constructor;
                if (ctor !== Object.prototype.constructor) {
                    if (instances.has(ctor)) {
                        throw new ConfigurationLoadError(`Duplicate configuration instances ${dependency.name}.`);
                    }

                    instances.set(ctor, dependency);
                }

                return dependency;
            }

            throw new ConfigurationLoadError(`Invalid dependency type (${typeof dependency}).`);
        };
    
        const visit = async (dependency: ConfigurationDependency, ancestors?: { [name: string]: boolean }) => {
            const configuration = await getInstance(dependency);

            if (visited[configuration.name]) {
                return;
            }
            
            if (!ancestors) {
                ancestors = {};
            }

            if (ancestors[configuration.name]) {
                throw new ConfigurationLoadError(`Circular dependency has been detected with configuration ${configuration.name}`);
            }

            ancestors[configuration.name] = true;

            if (configuration.dependencies) {
                for (const dependency of configuration.dependencies) {
                    await visit(dependency, ancestors);
                }
            }

            visited[configuration.name] = true;
    
            // this performs a depth-first topological sort but instead of inserting
            // to the front, push the configuration to the back of the list so that dependencies
            // come first
            sorted.push(configuration);
        };

        for (const configuration of this.configurations) {
            await visit(configuration);
        }

        return sorted;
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

    private isConfiguration(obj: any): obj is IConfiguration {
        // a configuration only requires a name so that's all we can really check for
        return typeof obj === "object" && obj.name !== undefined;
    }
}