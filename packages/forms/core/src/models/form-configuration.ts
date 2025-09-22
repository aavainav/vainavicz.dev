import { Component } from "vue";
import FormModel from "./form";

interface IDynamicFormComponentProps {
    readonly getFormModel: () => FormModel;
}

export interface IDynamicFormComponent {
    [key: string]: string | Component | FormModel;
    readonly component: Component;
    readonly props: IDynamicFormComponentProps;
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