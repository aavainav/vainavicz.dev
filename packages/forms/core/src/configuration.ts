import { IConfiguration } from "./services/configuration-loader";

export class CoreConfiguration implements IConfiguration {
    readonly name: string = "core";
    // Core configuration does not require any initialization logic
}