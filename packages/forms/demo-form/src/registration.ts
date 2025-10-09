import { createComponent, 
    IComponent, 
    IComponentConfigurator,
    IComponentInitializer } from "@forms/core";

export const IDemoFormRegistration = createComponent<IDemoFormRegistration>();
export interface IDemoFormRegistration {  
}

export class DemoFormRegistration implements IComponent {
    readonly name: string = "demo-form-registration";
    readonly componentWithProps: Map<any, Record<string, any>> = new Map();

    initialize?(init: IComponentInitializer): void { 
        init.config(IDemoFormRegistration).register((configurator: IComponentConfigurator) => {
            console.log("Configuring DemoFormRegistration...");
            
            return {
                someKey: "someValue",
                anotherKey: 42 
            }
        });
    }
}