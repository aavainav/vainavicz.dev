import { SectionModel, ISection, IField } from "@forms/core";

export interface IAgencySection extends ISection {
    readonly agencyName: IField<string>;
    readonly agencyCode: IField<string>;
}

export interface IAgencySectionAttributes extends Omit<IAgencySection, "id" | "revision"> {
}

export interface IAgencySectionModelAttributes extends IAgencySection {
}

export interface IAgencySectionModel extends ISection {
    agencyName: IField<string>;
    agencyCode: IField<string>;
}

export class AgencySectionModel extends SectionModel implements IAgencySection {
    public agencyName: IField<string>;
    public agencyCode: IField<string>;

    constructor(section: IAgencySection) {
        super(section); 

        this.agencyName = section.agencyName;
        this.agencyCode = section.agencyCode;

    }
 
    getAgencyName(): string | undefined {
        return this.agencyName?.value;
    }

    getAgencyCode(): string | undefined {
        return this.agencyCode?.value;
    }
}