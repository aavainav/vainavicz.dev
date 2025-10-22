import { Entity, IEntity } from "./entity";
import { SectionDefinition } from "./section-definition";
import { Mutable } from "../utilities/mutable"

export interface IPage extends IEntity {
    readonly name: string;
    readonly description?: string;
}

export interface IPageModel extends IPage {
}

export class PageModel extends Entity<SectionDefinition> implements IPageModel {
    public name: string;
    public description?: string;

    public async initialize(): Promise<void> {
        // Initialization logic if needed
    }

    public setName(name: string): void {
        (this as Mutable<IPageModel>).name = name;
    }

    public get<TSection>(sectionDefinition: SectionDefinition): TSection {
        return super.get<TSection>(sectionDefinition);
    }
}