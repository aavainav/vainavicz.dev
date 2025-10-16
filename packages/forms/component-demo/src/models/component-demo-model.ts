import { FormModel } from "@forms/core";

export interface IComponentDemo {
}

export interface IComponentDemoAttributes extends Omit<IComponentDemo, "id" | "revision"> {
}

export interface IComponentDemoModelAttributes extends IComponentDemo {
}

export interface IComponentDemoModel extends IComponentDemo {

}

export class ComponentDemoModel extends FormModel implements IComponentDemo {
    constructor() {
        super();
    }
}