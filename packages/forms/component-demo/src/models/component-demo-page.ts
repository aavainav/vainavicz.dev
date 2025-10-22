import { PageModel, SectionDefinition } from "@forms/core";
import { ComponentDemoSection } from "./component-demo-section";

export interface IComponentDemoPage {
    readonly section1: SectionDefinition<ComponentDemoSection>;
}

export class ComponentDemoPage extends PageModel implements IComponentDemoPage {
    public readonly section1: SectionDefinition<ComponentDemoSection>;

    public getSection1() {
        return this.get<ComponentDemoSection>(this.section1);
    }
}