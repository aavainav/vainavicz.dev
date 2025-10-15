import { IPage, PageModel } from "@forms/core";
import { DemoFormDefinition } from "../demo-form-definition";

export interface IFirstPage extends IPage {
}

export interface IFirstPageAttributes extends Omit<IFirstPage, "id" | "revision"> {
}

export interface IFirstPageModelAttributes extends IFirstPage {
}

export interface IFirstPageModel extends IFirstPage {
}   

export class FirstPageModel extends PageModel implements IFirstPageModel {
    public static readonly firstPageDefinition = DemoFormDefinition.formDefinition.firstPage;
}