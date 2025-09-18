import { Component } from "vue";
import FormModel from "./form";

export interface IDynamicFormComponent {
    [key: string]: string | Component | FormModel;
    readonly component: Component;
    readonly props: FormModel;
}
 
export interface IFormOptionAction {
    [key: string]: string | ((formModel: FormModel) => void) | undefined;
    readonly label: string;
    readonly formAction?: (formModel: FormModel) => void;
}

export interface IFormConfiguration {
    readonly id: string;
    readonly actions: Array<IFormOptionAction>;
    readonly formComponent: IDynamicFormComponent;
}