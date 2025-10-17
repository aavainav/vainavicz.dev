import { PageModel, SectionDefinition, SectionModel } from "@forms/core";

export interface IComponentDemoPage {
    readonly section1: SectionDefinition<SectionModel>;
}

export class ComponentDemoPage extends PageModel implements IComponentDemoPage {
    public readonly section1: SectionDefinition<SectionModel>;

}