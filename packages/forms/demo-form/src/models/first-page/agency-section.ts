import { SectionModel, ISection } from "@forms/core";

type Mutable<T> = { -readonly[P in keyof T]: T[P] };

export interface IAgencySection extends ISection {
    readonly agencyName?: string;
    readonly agencyCode?: string;
}

export interface IAgencySectionAttributes extends Omit<IAgencySection, "id" | "revision"> {
}

export interface IAgencySectionModelAttributes extends IAgencySection {
}

export interface IAgencySectionModel extends ISection {
    agencyName?: string;
    agencyCode?: string;
}

export class AgencySectionModel extends SectionModel implements IAgencySection {
    public agencyName?: string;
    public agencyCode?: string;

    constructor(section: IAgencySection) {
        super(section);
        this.agencyName = section.agencyName;
        this.agencyCode = section.agencyCode;
    }   
    
    setAgencyName(name: string) {
        (this as Mutable<IAgencySection>).agencyName = name;
    }
}